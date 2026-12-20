function reportSections(report) {
  const names = Object.fromEntries(reportFields.map(([key, title]) => [key, title]));
  const sections = [];
  function add(label, entry) {
    const lines = [];
    for (const [key, title] of Object.entries(names)) {
      if (entry[key].trim()) lines.push([title, entry[key].trim()]);
    }
    const hours = [];
    if (entry.stundenBetrieb.trim()) hours.push('Betrieb: ' + entry.stundenBetrieb.trim() + ' Std.');
    if (entry.stundenSchule.trim()) hours.push('Berufsschule: ' + entry.stundenSchule.trim() + ' Std.');
    if (hours.length) lines.push(['Ausbildungszeit', hours.join(' | ')]);
    if (lines.length) sections.push([label, lines]);
  }
  add('Wochenübersicht', report.weekly);
  report.daily.forEach((entry, index) => add(weekdays[index] + ', ' + formatDay(addDays(report.start, index)), entry));
  return sections;
}

function reportMeta(report) {
  return [
    ['Name', report.name.trim()],
    ['Ausbildungsberuf', report.occupation],
    ['Ausbildungsbetrieb', report.company.trim() || '—'],
    ['Ausbildungsjahr', report.year + '. Jahr'],
    ['Berichtszeitraum', `${formatDay(report.start)} – ${formatDay(addDays(report.start, 6))} (KW ${weekNumber(report.start)})`]
  ];
}

const cp1252 = '€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ';
function pdfHex(value) {
  let hex = '';
  for (const char of value.normalize('NFC')) {
    const point = char.codePointAt(0);
    const special = cp1252.indexOf(char);
    const code = point >= 32 && point <= 126 || point >= 160 && point <= 255 ? point : special >= 0 && point > 0 ? 128 + special : 0;
    if (!code) throw new RangeError('Zeichen außerhalb des PDF-Zeichensatzes.');
    hex += code.toString(16).padStart(2, '0');
  }
  return hex;
}

function pdfLines(value, width) {
  return value.replace(/\t/g, '   ').replace(/\r/g, '').split('\n').flatMap(line => {
    const remaining = Array.from(line);
    const lines = [];
    while (remaining.length > width) {
      const breakAt = remaining.slice(0, width + 1).lastIndexOf(' ');
      lines.push(remaining.splice(0, breakAt > 0 ? breakAt : width).join(''));
      if (remaining[0] === ' ') remaining.shift();
    }
    lines.push(remaining.join(''));
    return lines;
  });
}

function reportPdf(report) {
  const objects = [
    '',
    '<< /Type /Catalog /Pages 2 0 R >>',
    '',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>'
  ];
  const pages = [];
  let commands = [];
  let y;
  const text = (value, x, at, size = 10, font = 'F2', color = '0.14 0.11 0.19') => {
    commands.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${at} Tm <${pdfHex(value)}> Tj ET`);
  };
  const rule = (x1, x2, at) => commands.push(`0.79 0.75 0.85 RG 0.65 w ${x1} ${at} m ${x2} ${at} l S`);
  const finishPage = () => {
    rule(44, 551, 48);
    text('AzubiWerk', 44, 33, 9);
    text('Seite ' + (pages.length + 1), 502, 33, 9);
    const stream = commands.join('\n') + '\n';
    const contents = objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`) - 1;
    pages.push(objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contents} 0 R >>`) - 1);
    commands = [];
  };
  function newPage() {
    commands.push('0.34 0.21 0.68 rg 44 788 49 4 re f');
    text('Ausbildungsnachweis', 44, 754, 25, 'F1');
    y = 723;
    for (const [label, value] of reportMeta(report)) {
      text(label, 44, y, 10, 'F1');
      for (const line of pdfLines(value, 60)) {
        text(line, 184, y);
        y -= 14;
      }
    }
    y -= 5;
    rule(44, 551, y);
    y -= 24;
  }
  function ensureSpace(height) {
    if (y - height >= 63) return;
    finishPage();
    newPage();
  }
  newPage();
  const sections = reportSections(report);
  if (!sections.length) {
    text('Keine Tätigkeiten erfasst.', 44, y);
    y -= 24;
  }
  for (const [heading, entries] of sections) {
    ensureSpace(54);
    text(heading, 44, y, 14, 'F1', '0.34 0.21 0.68');
    y -= 20;
    for (const [label, value] of entries) {
      ensureSpace(30);
      text(label, 44, y, 11, 'F1');
      y -= 16;
      for (const line of pdfLines(value, 82)) {
        ensureSpace(14);
        text(line, 44, y);
        y -= 14;
      }
      y -= 8;
    }
    y -= 7;
  }
  ensureSpace(80);
  const signAt = Math.min(y - 32, 132);
  rule(44, 277, signAt);
  rule(318, 551, signAt);
  text('Datum und Unterschrift Azubi', 44, signAt - 16, 10, 'F1');
  text('Datum und Unterschrift Ausbildende/r', 318, signAt - 16, 10, 'F1');
  finishPage();
  objects[2] = `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map(page => page + ' 0 R').join(' ')}] >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let index = 1; index < objects.length; index++) {
    offsets.push(pdf.length);
    pdf += `${index} 0 obj\n${objects[index]}\nendobj\n`;
  }
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n` +
    offsets.slice(1).map(offset => String(offset).padStart(10, '0') + ' 00000 n \n').join('') +
    `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return pdf;
}

function printReport(report) {
  document.querySelector('.print-report')?.remove();
  const article = document.createElement('article');
  article.className = 'print-report';
  article.innerHTML = `<h1>Ausbildungsnachweis</h1><dl>${reportMeta(report).map(([label, value]) => `<div><dt>${textHTML(label)}</dt><dd>${textHTML(value)}</dd></div>`).join('')}</dl>
    ${reportSections(report).map(([heading, entries]) => `<section><h2>${textHTML(heading)}</h2>${entries.map(([label, value]) => `<h3>${textHTML(label)}</h3><p>${textHTML(value)}</p>`).join('')}</section>`).join('')}
    <div class="print-signatures"><span>Datum und Unterschrift Azubi</span><span>Datum und Unterschrift Ausbildende/r</span></div>`;
  document.body.append(article);
  window.print();
}
