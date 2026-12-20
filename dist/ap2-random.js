// New values and task versions on every attempt for the full AP2 sets of the IT jobs (except
// IT-Systemelektroniker, which is generated in exam-sets-itse.js). Calculation tasks are replaced by
// generated, automatically marked tasks (fill-in tables, calculations with unit); open tasks stay
// self-marked and some come from a pool of versions. Points per task stay the same.
function ap2SetById(id) {
  return Object.values(ap2FullSets).flat().find(set => set.id === id);
}
// patches: { caseIndex: (r, item) => newItem }
function randomizeSet(id, patches) {
  const set = ap2SetById(id);
  if (!set) return;
  const base = set.cases;
  set.build = r => base.map((item, index) => patches[index] ? patches[index](r, item) : item);
}
// Replace scenario, attachments and single tasks of an Aufgabe: edit(item, { scenario, attachments, tasks: { 2: task } })
const edit = (item, { scenario, attachments, tasks = {} }) => ({
  ...item,
  scenario: scenario ?? item.scenario,
  attachments: attachments ?? item.attachments,
  tasks: item.tasks.map((task, index) => tasks[index] ?? task)
});
const ipCell = text => ({ a: [text] });
const num = (a, tol, unit) => ({ a, ...(tol === undefined ? {} : { tol }), ...(unit ? { unit } : {}) });

// Anwendungsentwicklung ---------------------------------------------------------------------------
randomizeSet('ae-software-satz', {
  0: (r, item) => {
    const devHours = r.step(80, 160, 10), devRate = r.pick([60, 65, 70, 75]), pmHours = r.step(20, 60, 5), pmRate = r.pick([80, 85, 90]), setup = r.step(800, 2000, 100), saving = r.step(800, 1600, 50);
    const total = 2 * devHours * devRate + pmHours * pmRate + setup;
    const months = roundTo(total / saving, 1);
    return edit(item, {
      attachments: [{ title: 'Kalkulationsgrundlage', body: sheet(['Position', 'Menge', 'Satz'], [['Entwicklung (2 Personen)', `je ${devHours} h`, `${devRate} € je h`], ['Projektleitung', `${pmHours} h`, `${pmRate} € je h`], ['Einrichtung Hosting und Stores', 'pauschal', euro(setup)]]) }],
      tasks: { 3: calcTask(6, `Berechne die Projektkosten laut Anlage 1 und die Amortisationszeit in Monaten, wenn die App monatlich ${euro(saving)} Personalkosten in der Telefonannahme einspart.`, [{ label: 'Projektkosten', a: total, unit: '€' }, { label: 'Amortisation', a: months, unit: 'Monate', tol: 0.1 }],
        `2 · ${devHours} h · ${devRate} € = ${euro(2 * devHours * devRate)}, ${pmHours} h · ${pmRate} € = ${euro(pmHours * pmRate)}, Einrichtung ${euro(setup)}: zusammen ${euro(total)}. ${euro(total)} ÷ ${euro(saving)} ≈ ${de(months, 1)} Monate.`) }
    });
  },
  2: (r, item) => edit(item, { tasks: { 1: pool(item.tasks[1],
    matchTask('Ordne die HTTP-Statuscodes der passenden Situation in der Buchungs-App zu.', ['Die Buchung wurde angelegt.', 'Das Rad ist inzwischen von jemand anderem gebucht.', 'Der Kunde ist nicht angemeldet.', 'Die Station mit dieser ID gibt es nicht.', 'Die Anfrage enthält kein gültiges Datum.'], ['201 Created', '409 Conflict', '401 Unauthorized', '404 Not Found', '400 Bad Request'], [0, 1, 2, 3, 4],
      '201: Ressource angelegt. 409: Konflikt mit dem aktuellen Zustand. 401: nicht authentifiziert. 404: Ressource nicht gefunden. 400: fehlerhafte Anfrage.', 6)) } }),
  3: (r, item) => {
    const block = r.pick([15, 30, 60]), price = r.pick([1, 1.5, 2, 2.5, 3]), cap = price * r.int(6, 12);
    const fee = minutes => Math.min(cap, Math.ceil(minutes / block) * price);
    const capMinutes = Math.ceil(cap / price) * block;
    const cases = [1, block, block + 1, capMinutes - block, capMinutes, capMinutes + 1, r.int(2, 4) * block + r.int(1, block - 1)];
    return edit(item, {
      scenario: `Vor dem Start der App soll die Preisberechnung getestet werden: Jede angefangene Einheit von ${block} Minuten kostet ${euro(price)}, höchstens jedoch ${euro(cap)} je Tag.`,
      tasks: { 0: tableTask(8, 'Ermittle für die Testfälle (Mietdauer in Minuten) den erwarteten Preis.', ['Testfall', 'Mietdauer', 'erwarteter Preis'],
        cases.map((minutes, index) => [String(index + 1), `${minutes} min`, num(fee(minutes), 0.001, '€')]),
        `Preis = aufgerundete Anzahl der ${block}-Minuten-Einheiten · ${euro(price)}, höchstens ${euro(cap)}. Grenzwerte liegen bei ${block} / ${block + 1} min und bei ${capMinutes} / ${capMinutes + 1} min (Tageshöchstpreis).`) }
    });
  }
});

randomizeSet('ae-algorithmen-satz', {
  0: (r, item) => {
    const articles = r.sample(['A', 'B', 'C', 'D', 'E'], 3).sort();
    const orders = Array.from({ length: 6 }, () => [r.pick(articles), r.int(1, 9)]);
    const totals = articles.map(a => orders.filter(([x]) => x === a).reduce((s, [, m]) => s + m, 0));
    return edit(item, {
      attachments: [{ title: 'Testdaten', body: listing('[' + orders.map(([a, m]) => `("${a}", ${m})`).join(', ') + ']') }],
      tasks: { 1: tableTask(6, 'Führe mit den Daten aus Anlage 1 einen Schreibtischtest durch und gib das Ergebnis je Artikel an.', ['Artikel', 'Gesamtmenge'],
        articles.map((a, i) => [a, num(totals[i], 0)]), articles.map((a, i) => `${a} = ${totals[i]}`).join(', ') + (totals.some(t => t === 0) ? ' (nicht bestellt)' : '') + '.') }
    });
  },
  1: (r, item) => {
    const values = r.sample([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 17, 18, 19], 5);
    if (values.every((v, i) => i === 0 || values[i - 1] < v)) [values[0], values[4]] = [values[4], values[0]];
    const passes = [];
    const list = [...values];
    for (let pass = 0; pass < list.length - 1; pass++) {
      let swapped = false;
      for (let i = 0; i < list.length - 1 - pass; i++) if (list[i] > list[i + 1]) { [list[i], list[i + 1]] = [list[i + 1], list[i]]; swapped = true; }
      if (!swapped) break;
      passes.push([...list]);
    }
    const sorted = r.sample(Array.from({ length: 60 }, (_, i) => i * 3 + 2), 10).sort((a, b) => a - b);
    const target = r.pick(sorted);
    const steps = [];
    let lo = 0, hi = sorted.length - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      steps.push([mid, sorted[mid]]);
      if (sorted[mid] === target) break;
      if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    const n = r.pick([1000, 50000, 1000000, 4000000]);
    return edit(item, { tasks: {
      0: tableTask(8, `Sortiere ${values.join(', ')} mit Bubblesort aufsteigend und gib die Liste nach jedem Durchlauf an, in dem getauscht wurde.`, ['Durchlauf', '1', '2', '3', '4', '5'],
        passes.map((row, index) => [String(index + 1), ...row.map(v => num(v, 0))]), passes.map((row, i) => `Durchlauf ${i + 1}: ${row.join(', ')}`).join('. ') + '. Danach folgt ein Durchlauf ohne Tausch.'),
      1: tableTask(7, `Gib an, mit welchen Elementen bei der binären Suche nach ${target} in [${sorted.join(', ')}] verglichen wird. Index ab 0, die Mitte wird abgerundet.`, ['Vergleich', 'Index', 'Wert'],
        steps.map(([index, value], i) => [String(i + 1), num(index, 0), num(value, 0)]), `Mitte = (links + rechts) ÷ 2 abgerundet. Vergleiche: ${steps.map(([i, v]) => `Index ${i} (${v})`).join(', ')}.`),
      2: calcTask(4, `Wie viele Vergleiche brauchen lineare und binäre Suche bei ${de(n)} Elementen im ungünstigsten Fall?`, [{ label: 'linear', a: n, unit: 'Vergleiche', tol: 0 }, { label: 'binär', a: Math.floor(Math.log2(n)) + 1, unit: 'Vergleiche', tol: 0 }],
        `Linear: bis zu ${de(n)} Vergleiche, O(n). Binär: ⌊log₂ ${de(n)}⌋ + 1 = ${Math.floor(Math.log2(n)) + 1} Vergleiche, O(log n).`)
    } });
  },
  2: (r, item) => {
    const city = r.pick(['Köln', 'Bremen', 'Leipzig', 'Mainz', 'Kassel']);
    const article = r.int(1000, 9999), pct = r.pick([3, 4, 5, 8, 10]);
    return edit(item, { tasks: {
      0: scored(6, `Gib die Namen aller Kunden aus ${city} alphabetisch sortiert aus.`, [3, `SELECT name FROM Kunde WHERE ort = '${city}'`], [3, 'ORDER BY name (aufsteigend).']),
      3: scored(6, `Erhöhe alle Preise der Positionen von Artikel ${article} um ${pct} % und erkläre, warum du dafür eine Transaktion nutzt.`,
        [3, `UPDATE Position SET preis = preis * ${(1 + pct / 100).toFixed(2)} WHERE artikel_id = ${article};`],
        [3, 'Transaktion: Bei einem Fehler wird mit ROLLBACK alles zurückgenommen. Das Ergebnis lässt sich vor dem COMMIT prüfen.'])
    } });
  }
});

// Systemintegration -------------------------------------------------------------------------------
randomizeSet('si-administration-satz', {
  0: (r, item) => {
    const vms = [['Domänencontroller', r.pick([4, 8])], ['Dateiserver', r.pick([8, 16, 24])], ['Dokumentenmanagement', r.pick([16, 24, 32])], ['Mailserver', r.pick([12, 16, 24])], ['Reserve Hypervisor', r.pick([4, 8])]];
    const reserve = r.pick([20, 25, 30]);
    const sum = vms.reduce((s, [, gb]) => s + gb, 0);
    const need = roundTo(sum * (1 + reserve / 100), 2);
    const models = [64, 96, 128, 192, 256, 384];
    const fit = models.find(m => m >= need);
    const start = Math.max(0, models.indexOf(fit) - 1);
    const options = models.slice(start, start + 3);
    const disks = r.int(4, 8), size = r.pick([2, 4, 8, 12]);
    return edit(item, {
      attachments: [{ title: 'Geplante VMs und Servermodelle', body: sheet(['VM', 'RAM'], vms.map(([name, gb]) => [name, `${gb} GB`])) + `<p>Servermodelle: ${options.map((m, i) => `S${i + 1} mit ${m} GB`).join(', ')} RAM.</p>` }],
      tasks: {
        1: tableTask(7, `Berechne den Arbeitsspeicherbedarf mit ${reserve} % Reserve und wähle das kleinste passende Servermodell aus Anlage 1.`, ['Angabe', 'Wert'], [
          ['Summe der VMs', num(sum, 0, 'GB')], [`Bedarf mit ${reserve} % Reserve`, num(need, 0.05, 'GB')], ['Servermodell', { o: options.map((m, i) => `S${i + 1}`), a: options.indexOf(fit) }]
        ], `Summe ${sum} GB, mit Reserve ${sum} GB · ${de(1 + reserve / 100, 2)} = ${de(need, 2)} GB. Kleinstes passendes Modell: S${options.indexOf(fit) + 1} mit ${fit} GB.`),
        2: calcTask(6, `Berechne die Nutzkapazität von RAID 5 und RAID 6 mit ${disks} Festplatten zu je ${size} TB.`, [{ label: 'RAID 5', a: (disks - 1) * size, unit: 'TB', tol: 0 }, { label: 'RAID 6', a: Math.max(0, disks - 2) * size, unit: 'TB', tol: 0 }],
          `RAID 5: (n − 1) · C = ${(disks - 1) * size} TB. RAID 6: (n − 2) · C = ${(disks - 2) * size} TB. RAID 6 braucht mindestens vier Platten.`)
      }
    });
  },
  1: (r, item) => {
    const type = r.pick(['inkrementell', 'differenziell']);
    const days = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const target = r.int(1, 5);
    const rows = [['Sonntag', 'Vollsicherung', yesNo(0)], ...days.slice(0, target).map((day, index) => [day, type, yesNo(type === 'inkrementell' || index === target - 1 ? 0 : 1)])];
    const tb = r.step(0.8, 4, 0.2), speed = r.pick([150, 200, 250, 400]);
    const hours = roundTo(tb * 1e6 / speed / 3600, 2);
    return edit(item, {
      scenario: `Die Kanzlei sichert sonntags voll. Montag bis Samstag wird abends ${type} gesichert. Am ${days[target]}morgen müssen die Daten auf den Stand vom ${days[target - 1]}abend zurückgesetzt werden.`,
      tasks: {
        0: pool(item.tasks[0], tableTask(8, 'Kennzeichne, welche Sicherungen für die Wiederherstellung benötigt werden.', ['Sicherung vom', 'Art', 'benötigt?'], rows,
          type === 'inkrementell' ? 'Inkrementell: Vollsicherung und alle folgenden Inkremente bis zum gewünschten Stand.' : 'Differenziell: Vollsicherung und nur die letzte differenzielle Sicherung.')),
        2: calcTask(5, `Berechne die Dauer einer Vollsicherung von ${de(tb)} TB bei effektiv ${speed} MB/s in Stunden (dezimale Einheiten).`, [{ label: 'Dauer', a: hours, unit: 'h', tol: 0.02 }],
          `${de(tb)} TB = ${de(tb * 1e6)} MB. ÷ ${speed} MB/s = ${de(tb * 1e6 / speed)} s ≈ ${de(hours, 2)} h.`)
      }
    });
  },
  3: (r, item) => {
    const availability = r.pick([99, 99.5, 99.8, 99.9]);
    const hours = roundTo(720 * (100 - availability) / 100, 2);
    return edit(item, {
      scenario: `Der Server soll überwacht werden. Die Kanzlei verlangt im Monat (30 Tage) eine Verfügbarkeit von ${de(availability)} %.`,
      tasks: { 3: calcTask(6, 'Berechne die höchstens zulässige Ausfallzeit im Monat in Stunden und in Minuten.', [{ label: 'Ausfallzeit', a: hours, unit: 'h', tol: 0.01 }, { label: 'Ausfallzeit', a: roundTo(hours * 60, 1), unit: 'min', tol: 0.5 }],
        `30 · 24 h = 720 h, davon ${de(roundTo(100 - availability, 2))} % = ${de(hours, 2)} h = ${de(roundTo(hours * 60, 1))} min.`) }
    });
  }
});

randomizeSet('si-netze-satz', {
  0: (r, item) => {
    const third = r.int(10, 99), parts = r.pick([2, 4, 8]);
    const size = 256 / parts, prefix = 24 + Math.log2(parts);
    const names = ['Verwaltung', 'Produktion', 'Server', 'Gäste', 'Lager', 'Technik', 'Vertrieb', 'Management'].slice(0, parts);
    const shown = parts > 4 ? r.sample(names.map((n, i) => i), 4).sort((a, b) => a - b) : names.map((n, i) => i);
    const big = r.pick([20, 21, 22, 23]);
    const bigHosts = 2 ** (32 - big) - 2;
    const bigMask = ['255.255.240.0', '255.255.248.0', '255.255.252.0', '255.255.254.0'][big - 20];
    const a = size * r.int(0, parts - 1) + r.int(1, size - 2);
    const b = r.chance(0.5) ? Math.floor(a / size) * size + r.int(1, size - 2) : ((Math.floor(a / size) + 1) % parts) * size + r.int(1, size - 2);
    const same = Math.floor(a / size) === Math.floor(b / size);
    return edit(item, {
      scenario: `Das Möbelwerk Krause trennt sein Netz 192.168.${third}.0/24 in ${parts} gleich große Bereiche: ${names.join(', ')}.`,
      tasks: {
        0: tableTask(10, `Bilde ${parts} gleich große Subnetze (Präfix /${prefix}). Vervollständige die Tabelle für die angegebenen Bereiche.`, ['Bereich', 'Netzadresse', 'erster Host', 'letzter Host', 'Broadcast'],
          shown.map(i => [names[i], ipCell(`192.168.${third}.${i * size}`), ipCell(`192.168.${third}.${i * size + 1}`), ipCell(`192.168.${third}.${i * size + size - 2}`), ipCell(`192.168.${third}.${i * size + size - 1}`)]),
          `/${prefix}, Maske 255.255.255.${256 - size}, ${size - 2} Hosts je Netz. ` + shown.map(i => `${names[i]}: .${i * size} (.${i * size + 1}–.${i * size + size - 2}, Broadcast .${i * size + size - 1})`).join('; ') + '.'),
        1: tableTask(6, `Gib für ein /${big}-Netz die Subnetzmaske und die Anzahl möglicher Hosts an.`, ['Angabe', 'Wert'], [['Subnetzmaske', ipCell(bigMask)], ['Hosts', num(bigHosts, 0)]],
          `2^${32 - big} − 2 = ${de(bigHosts)} Hosts, Maske ${bigMask}.`),
        2: { ...choice(`Können 192.168.${third}.${a}/${prefix} und 192.168.${third}.${b}/${prefix} ohne Router kommunizieren?`, ['Ja, beide liegen im selben Subnetz.', 'Nein, sie liegen in verschiedenen Subnetzen.'], same ? 0 : 1,
          `.${a} liegt im Netz .${Math.floor(a / size) * size}/${prefix}, .${b} im Netz .${Math.floor(b / size) * size}/${prefix}. ${same ? 'Gleiches Netz, direkte Kommunikation möglich.' : 'Verschiedene Netze, ein Router oder Layer-3-Switch ist nötig.'}`), points: 5, keepOrder: true }
      }
    });
  },
  2: (r, item) => {
    const v6 = r.pick([
      ['2001:0db8:0000:0000:0a00:0000:0000:0001', ['2001:db8::a00:0:0:1']],
      ['2001:0db8:0000:0042:0000:0000:0000:0010', ['2001:db8:0:42::10']],
      ['fe80:0000:0000:0000:0204:61ff:fe9d:f156', ['fe80::204:61ff:fe9d:f156']],
      ['2a02:0810:0000:0000:0000:0000:0bad:0001', ['2a02:810::bad:1']]
    ]);
    const services = r.sample([['HTTPS', '443', 0], ['DNS', '53', 2], ['SSH', '22', 0], ['SMTP', '25', 0], ['HTTP', '80', 0], ['RDP', '3389', 0], ['DHCP (Server)', '67', 1], ['NTP', '123', 1], ['IMAPS', '993', 0], ['SNMP', '161', 1]], 5);
    const protocols = ['TCP', 'UDP', 'UDP und TCP'];
    return edit(item, { tasks: {
      0: tableTask(6, 'Kürze die IPv6-Adresse so weit wie möglich.', ['IPv6-Adresse', 'gekürzt'], [[v6[0], { a: v6[1] }]],
        `Führende Nullen je Block entfallen, die längste Folge von Null-Blöcken wird einmal durch „::“ ersetzt: ${v6[1][0]}.`),
      3: tableTask(6, 'Gib zu den Diensten den Standardport und das Transportprotokoll an.', ['Dienst', 'Port', 'Protokoll'],
        services.map(([name, port, proto]) => [name, num(Number(port), 0), { o: protocols, a: proto }]), services.map(([name, port, proto]) => `${name} ${port}/${protocols[proto]}`).join(', ') + '.')
    } });
  },
  3: (r, item) => {
    const gb = r.step(2, 20, 0.5), mbit = r.pick([50, 100, 250, 500]);
    const seconds = gb * 8000 / mbit;
    return edit(item, { tasks: { 1: calcTask(6, `Wie lange dauert die Übertragung von ${de(gb)} GB über eine Leitung mit ${mbit} Mbit/s (ohne Overhead)?`, [{ label: 'Dauer', a: roundTo(seconds, 1), unit: 's', tol: 0.5 }, { label: 'Dauer', a: roundTo(seconds / 60, 2), unit: 'min', tol: 0.02 }],
      `${de(gb)} GB · 8.000 = ${de(gb * 8000)} Mbit. ÷ ${mbit} Mbit/s = ${de(seconds, 1)} s ≈ ${de(seconds / 60, 2)} min.`) } });
  }
});

// Daten- und Prozessanalyse -----------------------------------------------------------------------
randomizeSet('dp-prozess-satz', {
  0: (r, item) => {
    const wait1 = r.step(8, 30, 1), work1 = r.step(0.25, 1, 0.25), wait2 = r.step(6, 24, 1), work2 = r.step(0.25, 1, 0.25);
    const total = wait1 + work1 + wait2 + work2;
    const share = roundTo((wait1 + wait2) / total * 100, 1);
    return edit(item, {
      attachments: [item.attachments[0], { title: 'Gemessene Zeiten', body: sheet(['Schritt', 'Art', 'Dauer'], [['Warten auf Prüfung', 'Liegezeit', `${de(wait1)} h`], ['Zustand prüfen', 'Bearbeitung', `${de(work1)} h`], ['Warten auf Buchhaltung', 'Liegezeit', `${de(wait2)} h`], ['Gutschrift erstellen', 'Bearbeitung', `${de(work2)} h`]]) }],
      tasks: { 1: calcTask(6, 'Berechne die Durchlaufzeit aus Anlage 2 und den Anteil der Liegezeit.', [{ label: 'Durchlaufzeit', a: total, unit: 'h', tol: 0.01 }, { label: 'Anteil Liegezeit', a: share, unit: '%', tol: 0.1 }],
        `Durchlaufzeit ${de(wait1)} + ${de(work1)} + ${de(wait2)} + ${de(work2)} = ${de(total)} h. Liegezeit ${de(wait1 + wait2)} h ÷ ${de(total)} h ≈ ${de(share, 1)} %.`) }
    });
  },
  2: (r, item) => {
    const once = r.step(10000, 30000, 1000), yearly = r.step(1200, 4800, 200), saved = r.step(0.1, 0.3, 0.05), rate = r.pick([40, 45, 50, 55]), cases = r.step(4000, 9000, 500);
    const gross = roundTo(cases * saved * rate, 2), net = roundTo(gross - yearly, 2);
    const months = roundTo(once / net * 12, 1);
    return edit(item, {
      scenario: `Die Prüfung von Gutschriften soll teilweise automatisiert werden. Es gibt ${de(cases)} Retouren im Jahr. Die Lösung kostet einmalig ${euro(once)} und jährlich ${euro(yearly)}. Sie spart ${de(saved)} Stunden je Retoure bei ${rate} € je Stunde.`,
      tasks: { 0: calcTask(8, 'Berechne die jährliche Netto-Einsparung und die Amortisationszeit in Monaten.', [{ label: 'Einsparung netto', a: net, unit: '€' }, { label: 'Amortisation', a: months, unit: 'Monate', tol: 0.1 }],
        `${de(cases)} · ${de(saved)} h · ${rate} € = ${euro(gross)}, abzüglich ${euro(yearly)} = ${euro(net)}. ${euro(once)} ÷ ${euro(net)} · 12 ≈ ${de(months, 1)} Monate.`) }
    });
  }
});

randomizeSet('dp-daten-satz', {
  2: (r, item) => {
    const base = r.step(100, 200, 5);
    const values = Array.from({ length: 4 }, () => base + r.step(-20, 20, 5));
    values.splice(r.int(0, 4), 0, base * r.int(5, 9));
    const mean = roundTo(values.reduce((s, v) => s + v, 0) / values.length, 2);
    const median = [...values].sort((a, b) => a - b)[2];
    const outlier = Math.max(...values);
    return edit(item, {
      scenario: `Die Verkaufsdaten von drei Filialen werden zusammengeführt. Eine Filiale meldet diese Tagesumsätze: ${values.map(v => euro(v)).join(', ')}.`,
      tasks: {
        1: { ...calcTask(6, 'Berechne Mittelwert und Median der Tagesumsätze.', [{ label: 'Mittelwert', a: mean, unit: '€', tol: 0.01 }, { label: 'Median', a: median, unit: '€' }],
          `Mittelwert ${values.map(v => de(v)).join(' + ')} = ${de(values.reduce((s, v) => s + v, 0))} ÷ 5 = ${euro(mean)}. Median (mittlerer Wert der sortierten Reihe) = ${euro(median)}.`) },
        2: scored(7, `Welcher Wert ist aussagekräftiger, und wie gehst du mit dem Wert ${euro(outlier)} um?`,
          [4, 'Der Median ist robust gegen den Ausreißer, der Mittelwert wird verzerrt.'],
          [3, 'Ausreißer prüfen (Erfassungsfehler oder echter Sonderumsatz), Regel festlegen und dokumentieren, nicht ungeprüft löschen.'])
      }
    });
  }
});

// Digitale Vernetzung -----------------------------------------------------------------------------
randomizeSet('dv-diagnose-satz', {
  0: (r, item) => {
    const rows = r.sample([['Defekter Stecker am Patchkabel', 0], ['Duplex-Mismatch zwischen Switch und Gateway', 1], ['Falsches Standardgateway eingetragen', 2], ['Abgelaufenes TLS-Zertifikat des Brokers', 4], ['Firewall blockiert TCP-Port 8883', 3], ['Port im falschen VLAN', 1], ['Doppelte IP-Adresse im Netz', 2], ['Glasfaser-Transceiver ohne Signal', 0]], 4);
    const layers = ['1', '2', '3', '4', '5–7'];
    return edit(item, { tasks: { 2: tableTask(6, 'Ordne die Fehlerbilder der OSI-Schicht zu, auf der die Ursache liegt.', ['Fehlerbild', 'Schicht'], rows.map(([text, layer]) => [text, { o: layers, a: layer }]),
      rows.map(([text, layer]) => `${text}: Schicht ${layers[layer]}`).join('. ') + '.') } });
  },
  1: (r, item) => {
    const lo = r.pick([0, -20, -50]), hi = r.pick([100, 150, 200]), ma = r.step(5, 19, 0.5);
    const value = roundTo(lo + (ma - 4) / 16 * (hi - lo), 2);
    return edit(item, { tasks: { 2: calcTask(6, `Ein Sensor liefert 4–20 mA für ${lo} bis ${hi} °C. Welche Temperatur entspricht ${de(ma)} mA?`, [{ label: 'Temperatur', a: value, unit: '°C', tol: 0.05 }],
      `T = ${lo} °C + (${de(ma)} mA − 4 mA) ÷ 16 mA · ${hi - lo} K = ${de(value, 2)} °C.`) } });
  },
  3: (r, item) => {
    const cams = r.int(6, 16), watt = r.pick([4.5, 6.5, 8, 12.95]), budget = r.pick([90, 120, 150, 185, 240]);
    const need = roundTo(cams * watt, 2);
    return edit(item, {
      scenario: `Nach einem Umbau wird die Verkabelung gemessen. An einem Switch hängen ${cams} PoE-Kameras.`,
      tasks: { 1: tableTask(6, `Jede Kamera braucht ${de(watt)} W, der Switch hat ein PoE-Budget von ${budget} W. Prüfe, ob das Budget reicht.`, ['Angabe', 'Wert'], [
        ['PoE-Bedarf', num(need, 0.05, 'W')], ['Reserve (negativ = Fehlbedarf)', num(roundTo(budget - need, 2), 0.05, 'W')], ['Budget reicht?', yesNo(need <= budget ? 0 : 1)]
      ], `${cams} · ${de(watt)} W = ${de(need, 2)} W. ${budget} W − ${de(need, 2)} W = ${de(roundTo(budget - need, 2), 2)} W. ${need <= budget ? 'Das Budget reicht.' : 'Das Budget reicht nicht, ein zweiter Switch oder ein größeres Budget ist nötig.'}`) }
    });
  }
});

randomizeSet('dv-betrieb-satz', {
  0: (r, item) => {
    const second = r.int(1, 200), sensors = r.int(30, 120), gateways = r.int(2, 12);
    const sensorPrefix = [27, 26, 25, 24, 23].find(p => 2 ** (32 - p) - 2 >= sensors * 1.2) ?? 23;
    const gwPrefix = [29, 28, 27].find(p => 2 ** (32 - p) - 2 >= gateways + 2) ?? 27;
    return edit(item, {
      scenario: `Halle 3 erhält ${sensors} neue Sensoren und ${gateways} Gateways. Das Werk nutzt das Netz 10.20.0.0/16. Für die Halle ist der Bereich ab 10.20.${second}.0 frei.`,
      tasks: { 0: tableTask(8, 'Wähle jeweils das kleinste passende Präfix (Sensoren mit mindestens 20 % Reserve) und gib die Anzahl nutzbarer Adressen an.', ['Netz', 'Präfix', 'nutzbare Adressen'], [
        ['Sensoren', { a: [`/${sensorPrefix}`, String(sensorPrefix)] }, num(2 ** (32 - sensorPrefix) - 2, 0)],
        ['Gateways (+ 2 Adressen für Router und Reserve)', { a: [`/${gwPrefix}`, String(gwPrefix)] }, num(2 ** (32 - gwPrefix) - 2, 0)]
      ], `Sensoren: ${sensors} · 1,2 = ${de(Math.ceil(sensors * 1.2))} Adressen → /${sensorPrefix} mit ${2 ** (32 - sensorPrefix) - 2} Hosts. Gateways: ${gateways} + 2 → /${gwPrefix} mit ${2 ** (32 - gwPrefix) - 2} Hosts.`) }
    });
  },
  1: (r, item) => {
    const sensors = r.int(30, 120), every = r.pick([1, 2, 5, 10, 30]), bytes = r.pick([120, 200, 256, 512]);
    const perDay = sensors * (86400 / every) * bytes;
    const mb = roundTo(perDay / 1e6, 2);
    return edit(item, {
      scenario: `Die ${sensors} Sensoren senden alle ${every} Sekunden eine Nachricht mit ${bytes} Byte. Die Auswertung soll künftig in der Cloud laufen.`,
      tasks: { 1: calcTask(6, 'Berechne das Datenvolumen pro Tag in MB (dezimal, ohne Overhead).', [{ label: 'Nachrichten je Sensor', a: 86400 / every, unit: '', tol: 0 }, { label: 'Volumen', a: mb, unit: 'MB', tol: 0.05 }],
        `86.400 s ÷ ${every} s = ${de(86400 / every)} Nachrichten je Sensor. ${sensors} · ${de(86400 / every)} · ${bytes} Byte = ${de(perDay)} Byte ≈ ${de(mb, 2)} MB.`) }
    });
  },
  2: (r, item) => {
    const a = r.pick([99, 99.5, 99.9, 98.5]), b = r.pick([98, 99, 99.5, 99.8]);
    const total = roundTo(a * b / 100, 2);
    return edit(item, { tasks: { 3: calcTask(6, `Berechne die Gesamtverfügbarkeit, wenn das Gateway ${de(a)} % und der Switch ${de(b)} % verfügbar sind (Reihenschaltung).`, [{ label: 'Gesamtverfügbarkeit', a: total, unit: '%', tol: 0.01 }],
      `In Reihe werden die Verfügbarkeiten multipliziert: ${de(a / 100, 4)} · ${de(b / 100, 4)} = ${de(total / 100, 4)} = ${de(total, 2)} %.`) } });
  },
  3: (r, item) => {
    const count = r.int(6, 24), watt = r.pick([8, 10, 12, 15, 20]), price = r.step(0.25, 0.4, 0.01);
    const kwh = roundTo(count * watt * 8760 / 1000, 2), cost = roundTo(kwh * price, 2);
    return edit(item, {
      scenario: `Für die Erweiterung werden ${count} Gateways dauerhaft betrieben. Jedes nimmt ${watt} W auf. Strom kostet ${de(price, 2)} € je kWh.`,
      tasks: { 0: calcTask(7, `Berechne den jährlichen Energiebedarf und die Stromkosten der ${count} Gateways (365 Tage).`, [{ label: 'Energie', a: kwh, unit: 'kWh', tol: 0.5 }, { label: 'Kosten', a: cost, unit: '€', tol: 0.2 }],
        `${count} · ${watt} W · 8.760 h = ${de(kwh)} kWh. · ${de(price, 2)} €/kWh = ${euro(cost)}.`) }
    });
  }
});

// Digitalisierungsmanagement ----------------------------------------------------------------------
randomizeSet('dm-geschaeftsmodell-satz', {
  1: (r, item) => {
    const buy = r.step(8, 18, 0.5), overhead = r.pick([20, 25, 30]), profit = r.pick([5, 10, 15]), fixed = r.step(5000, 15000, 500);
    const cost = roundTo(buy * (1 + overhead / 100), 2), net = roundTo(cost * (1 + profit / 100), 2), gross = roundTo(net * 1.19, 2);
    const db = r.step(2.5, 6, 0.5), units = Math.ceil(fixed / db);
    const dbMonth = r.step(4, 9, 0.5), months = r.int(10, 30), clv = roundTo(dbMonth * months, 2);
    const ads = r.step(2000, 8000, 200), newCustomers = r.int(80, 300), cac = roundTo(ads / newCustomers, 2);
    return edit(item, {
      scenario: `Eine Kiste kostet im Einkauf ${euro(buy)}. Haas rechnet mit ${overhead} % Handlungskosten und ${profit} % Gewinn. Die monatlichen Fixkosten des Abos betragen ${euro(fixed)}.`,
      tasks: {
        0: tableTask(8, 'Kalkuliere den Netto- und den Bruttoverkaufspreis je Kiste bei 19 % Umsatzsteuer.', ['Kalkulationsschritt', 'Betrag'], [
          ['Bezugspreis', euro(buy)], [`+ ${overhead} % Handlungskosten = Selbstkosten`, num(cost, undefined, '€')], [`+ ${profit} % Gewinn = Nettoverkaufspreis`, num(net, undefined, '€')], ['+ 19 % USt = Bruttoverkaufspreis', num(gross, undefined, '€')]
        ], `${euro(buy)} · ${de(1 + overhead / 100, 2)} = ${euro(cost)}. · ${de(1 + profit / 100, 2)} = ${euro(net)}. · 1,19 = ${euro(gross)}.`),
        1: calcTask(6, `Wie viele Kisten müssen monatlich verkauft werden, um die Fixkosten zu decken, wenn der Deckungsbeitrag ${euro(db)} je Kiste beträgt?`, [{ label: 'Break-even', a: units, unit: 'Kisten', tol: 0 }],
          `${euro(fixed)} ÷ ${euro(db)} = ${de(fixed / db, 2)}, aufgerundet ${de(units)} Kisten.`),
        2: calcTask(5, `Ein Abokunde bringt im Monat ${euro(dbMonth)} Deckungsbeitrag und bleibt im Schnitt ${months} Monate. Berechne den Customer Lifetime Value ohne Abzinsung.`, [{ label: 'CLV', a: clv, unit: '€' }], `${euro(dbMonth)} · ${months} = ${euro(clv)}.`),
        3: calcTask(6, `Für ${euro(ads)} Werbung gewinnt Haas ${newCustomers} Abokunden. Berechne die Kosten je Neukunde (CAC) und das Verhältnis CLV zu CAC.`, [{ label: 'CAC', a: cac, unit: '€' }, { label: 'CLV : CAC', a: roundTo(clv / cac, 2), unit: ': 1', tol: 0.02 }],
          `${euro(ads)} ÷ ${newCustomers} = ${euro(cac)}. ${euro(clv)} ÷ ${euro(cac)} ≈ ${de(clv / cac, 2)} : 1. Ab etwa 3 : 1 gilt die Kundengewinnung als wirtschaftlich.`)
      }
    });
  },
  3: (r, item) => {
    const visits = r.step(5000, 30000, 500), orders = r.int(80, 600);
    const rate = roundTo(orders / visits * 100, 2);
    return edit(item, {
      scenario: `Im ersten Monat besuchen ${de(visits)} Personen die Aboseite, ${orders} schließen ein Abo ab.`,
      tasks: { 0: pool(
        scored(7, 'Berechne die Conversion Rate und nenne zwei Wege, sie zu verbessern.', [3, `${orders} ÷ ${de(visits)} · 100 ≈ ${de(rate, 2)} %.`], [4, 'Etwa kürzerer Bestellprozess, Probelieferung, Vertrauenssiegel, klare Preise, A/B-Tests.']),
        { ...calcTask(7, 'Berechne die Conversion Rate und die Anzahl Abschlüsse, wenn sie um 0,5 Prozentpunkte steigt.', [{ label: 'Conversion Rate', a: rate, unit: '%', tol: 0.01 }, { label: 'Abschlüsse neu', a: Math.round(visits * (rate + 0.5) / 100), unit: '', tol: 1 }],
          `${orders} ÷ ${de(visits)} · 100 ≈ ${de(rate, 2)} %. ${de(visits)} · ${de(rate + 0.5, 2)} % ≈ ${de(Math.round(visits * (rate + 0.5) / 100))} Abschlüsse.`) }
      ) }
    });
  }
});

// IT-System-Management ----------------------------------------------------------------------------
randomizeSet('ism-systemloesung-satz', {
  0: (r, item) => {
    const count = r.int(8, 25), buy = r.step(320, 690, 10), markup = r.pick([15, 20, 25]), lic = r.pick([3, 4, 5, 6]), hours = r.int(4, 12), rate = r.pick([75, 85, 95]);
    const tablets = roundTo(count * buy * (1 + markup / 100), 2), licence = count * lic * 12, setup = hours * rate;
    const net = roundTo(tablets + licence + setup, 2), gross = roundTo(net * 1.19, 2);
    return edit(item, {
      scenario: `Die Dachdeckerei Vogt will ${count} Tablets für ihre Monteure mit zentraler Geräteverwaltung (MDM). Du erstellst das Angebot.`,
      tasks: { 1: tableTask(8, `Kalkuliere das Angebot: Tablets ${euro(buy)} Einkauf mit ${markup} % Aufschlag, MDM-Lizenz ${euro(lic)} je Gerät und Monat für 12 Monate ohne Aufschlag, Einrichtung ${hours} h zu ${euro(rate)}.`, ['Position', 'Betrag netto'], [
        [`${count} Tablets`, num(tablets, undefined, '€')], ['MDM-Lizenzen (12 Monate)', num(licence, undefined, '€')], ['Einrichtung', num(setup, undefined, '€')], ['Summe netto', num(net, undefined, '€')], ['Summe brutto (19 % USt)', num(gross, undefined, '€')]
      ], `${count} · ${euro(buy)} · ${de(1 + markup / 100, 2)} = ${euro(tablets)}. ${count} · ${euro(lic)} · 12 = ${euro(licence)}. ${hours} · ${euro(rate)} = ${euro(setup)}. Netto ${euro(net)}, brutto ${euro(gross)}.`) }
    });
  },
  1: (r, item) => {
    const count = r.int(8, 25), mb = r.pick([20, 40, 60, 80, 120]), minutes = r.pick([1, 2, 3, 5]);
    const mbit = roundTo(count * mb * 8 / (minutes * 60), 2);
    return edit(item, {
      scenario: `Die Tablets sollen zentral verwaltet werden. Einige Monteure möchten auch private Apps nutzen. Morgens synchronisieren alle ${count} Tablets gleichzeitig je ${mb} MB.`,
      tasks: { 3: calcTask(6, `Berechne die nötige Bandbreite in Mbit/s, wenn die Synchronisation höchstens ${minutes} Minute${minutes > 1 ? 'n' : ''} dauern darf.`, [{ label: 'Bandbreite', a: mbit, unit: 'Mbit/s', tol: 0.05 }],
        `${count} · ${mb} MB · 8 = ${de(count * mb * 8)} Mbit. ÷ ${minutes * 60} s ≈ ${de(mbit, 2)} Mbit/s.`) }
    });
  },
  2: (r, item) => {
    const d = { A: r.int(1, 3), B: r.int(3, 8), C: r.int(2, 6), D: r.int(1, 4), E: r.int(1, 2), F: r.int(1, 4) };
    const pre = { A: [], B: ['A'], C: ['A'], D: ['B', 'C'], E: ['D'], F: ['C'] };
    const names = { A: 'Bedarfsanalyse', B: 'Beschaffung', C: 'MDM einrichten', D: 'Geräte konfigurieren', E: 'Schulung', F: 'Dokumentation' };
    const order = ['A', 'B', 'C', 'D', 'E', 'F'];
    const faz = {}, fez = {};
    for (const k of order) { faz[k] = Math.max(0, ...pre[k].map(p => fez[p])); fez[k] = faz[k] + d[k]; }
    const end = Math.max(...order.map(k => fez[k]));
    const sez = {}, saz = {};
    for (const k of [...order].reverse()) { const next = order.filter(n => pre[n].includes(k)); sez[k] = next.length ? Math.min(...next.map(n => saz[n])) : end; saz[k] = sez[k] - d[k]; }
    const critical = order.filter(k => saz[k] === faz[k]);
    return edit(item, {
      attachments: [{ title: 'Vorgangsliste', body: sheet(['Vorgang', 'Beschreibung', 'Dauer', 'Vorgänger'], order.map(k => [k, names[k], `${d[k]} ${d[k] === 1 ? 'Tag' : 'Tage'}`, pre[k].join(', ') || '–'])) }],
      tasks: { 0: tableTask(8, 'Berechne den Netzplan (Vorwärts- und Rückwärtsrechnung) und den Gesamtpuffer je Vorgang. Die Projektdauer ist das größte FEZ.', ['Vorgang', 'FAZ', 'FEZ', 'SAZ', 'SEZ', 'GP'],
        order.map(k => [k, num(faz[k], 0), num(fez[k], 0), num(saz[k], 0), num(sez[k], 0), num(saz[k] - faz[k], 0)]),
        `Projektdauer ${end} Tage. Kritischer Pfad (GP = 0): ${critical.join(' → ')}. ` + order.map(k => `${k}: ${faz[k]}/${fez[k]}/${saz[k]}/${sez[k]}, GP ${saz[k] - faz[k]}`).join('; ') + '.') }
    });
  },
  3: (r, item) => {
    const hours = r.int(4, 12), rate = r.pick([65, 75, 85, 95]), risk = r.pick([10, 15, 20]);
    const fee = roundTo(hours * rate * (1 + risk / 100), 2);
    return edit(item, {
      scenario: `Die Lösung wird übergeben. Vogt möchte danach einen Supportvertrag. Du schätzt ${hours} Stunden Aufwand im Monat zu ${euro(rate)}.`,
      tasks: { 3: calcTask(6, `Berechne die monatliche Supportpauschale netto mit ${risk} % Risikozuschlag und den Jahresbetrag brutto.`, [{ label: 'Monat netto', a: fee, unit: '€' }, { label: 'Jahr brutto', a: roundTo(fee * 12 * 1.19, 2), unit: '€', tol: 0.05 }],
        `${hours} h · ${euro(rate)} = ${euro(hours * rate)}, · ${de(1 + risk / 100, 2)} = ${euro(fee)}. Jahr: ${euro(fee)} · 12 · 1,19 = ${euro(roundTo(fee * 12 * 1.19, 2))}.`) }
    });
  }
});

// Kaufmännische Unterstützungsprozesse (Digitalisierungsmanagement und IT-System-Management) --------
const supportPatches = {
  0: (r, item) => {
    const count = r.int(10, 60), pA = r.step(90, 160, 2), rebA = r.pick([5, 8, 10, 15]), skA = r.pick([2, 3]), pB = roundTo(pA * r.step(0.85, 0.97, 0.01), 0), skB = r.pick([2, 3]), setupB = r.step(100, 400, 50);
    const listA = count * pA, afterRebA = roundTo(listA * (1 - rebA / 100), 2), totalA = roundTo(afterRebA * (1 - skA / 100), 2);
    const listB = count * pB, afterSkB = roundTo(listB * (1 - skB / 100), 2), totalB = roundTo(afterSkB + setupB, 2);
    const sk = r.pick([2, 3]), from = r.pick([10, 14]), to = r.pick([30, 45, 60]);
    const interest = roundTo(sk * 360 / (to - from), 2);
    return edit(item, {
      scenario: `Die Nordlicht IT GmbH beschafft ${count} Softwarelizenzen. Zwei Angebote liegen vor (Anlage 1). Die Rechnung wird innerhalb der Skontofrist bezahlt.`,
      attachments: [{ title: 'Angebote', body: sheet(['', 'Angebot A', 'Angebot B'], [['Preis je Lizenz', euro(pA), euro(pB)], ['Rabatt', `${rebA} %`, '–'], ['Skonto', `${skA} %`, `${skB} %`], ['Einrichtung', 'inklusive', `${euro(setupB)} (nicht skontierbar)`]]) }],
      tasks: {
        0: tableTask(8, 'Vergleiche die Angebote rechnerisch.', ['Schritt', 'Angebot A', 'Angebot B'], [
          ['Listenpreis gesamt', num(listA, undefined, '€'), num(listB, undefined, '€')],
          ['nach Rabatt', num(afterRebA, undefined, '€'), euro(listB)],
          ['nach Skonto', num(totalA, undefined, '€'), num(afterSkB, undefined, '€')],
          ['Gesamtpreis inkl. Einrichtung', num(totalA, undefined, '€'), num(totalB, undefined, '€')]
        ], `A: ${euro(listA)} − ${rebA} % = ${euro(afterRebA)} − ${skA} % = ${euro(totalA)}. B: ${euro(listB)} − ${skB} % = ${euro(afterSkB)} + ${euro(setupB)} = ${euro(totalB)}. ${totalA <= totalB ? 'A' : 'B'} ist ${euro(Math.abs(totalA - totalB))} günstiger.`),
        2: calcTask(5, `Lohnt sich ein Skontoabzug von ${sk} % bei Zahlung in ${from} statt ${to} Tagen? Berechne den Jahreszins näherungsweise (360 Tage).`, [{ label: 'Jahreszins', a: interest, unit: '%', tol: 0.05 }],
          `${sk} % · 360 ÷ (${to} − ${from}) = ${de(interest, 2)} %. Das liegt weit über üblichen Kreditzinsen, Skonto lohnt sich.`)
      }
    });
  },
  1: (r, item) => {
    const count = r.int(4, 20), price = r.step(850, 1500, 50), years = r.pick([3, 4, 5]), month = r.pick([['Januar', 12], ['April', 9], ['Juli', 6], ['Oktober', 3]]);
    const net = count * price, vat = roundTo(net * 0.19, 2);
    const yearly = roundTo(net / years, 2), first = roundTo(yearly * month[1] / 12, 2);
    const ust = r.step(4000, 15000, 100), vst = roundTo(ust * r.step(0.4, 0.9, 0.05), 0);
    return edit(item, {
      scenario: `Im ${month[0]} kauft Nordlicht ${count} Notebooks zu je ${euro(price)} netto auf Ziel.`,
      tasks: {
        0: tableTask(8, 'Bilde den Buchungssatz für den Kauf bei 19 % Umsatzsteuer.', ['Soll / Haben', 'Konto', 'Betrag'], [
          ['Soll', { o: ['Betriebs- und Geschäftsausstattung', 'Verbindlichkeiten aus L. u. L.', 'Vorsteuer', 'Umsatzsteuer', 'Bank'], a: 0 }, num(net, undefined, '€')],
          ['Soll', { o: ['Betriebs- und Geschäftsausstattung', 'Verbindlichkeiten aus L. u. L.', 'Vorsteuer', 'Umsatzsteuer', 'Bank'], a: 2 }, num(vat, undefined, '€')],
          ['an (Haben)', { o: ['Betriebs- und Geschäftsausstattung', 'Verbindlichkeiten aus L. u. L.', 'Vorsteuer', 'Umsatzsteuer', 'Bank'], a: 1 }, num(roundTo(net + vat, 2), undefined, '€')]
        ], `BGA ${euro(net)} und Vorsteuer ${euro(vat)} an Verbindlichkeiten aus Lieferungen und Leistungen ${euro(net + vat)}.`),
        1: calcTask(6, `Berechne die lineare Abschreibung bei ${years} Jahren Nutzungsdauer für ein volles Jahr und für das erste Jahr (monatsgenau ab ${month[0]}).`, [{ label: 'volles Jahr', a: yearly, unit: '€' }, { label: 'erstes Jahr', a: first, unit: '€' }],
          `${euro(net)} ÷ ${years} = ${euro(yearly)} je Jahr. Erstes Jahr ${month[1]} Monate: ${euro(yearly)} · ${month[1]} ÷ 12 = ${euro(first)}.`),
        3: calcTask(6, `Im Monat fallen ${euro(ust)} Umsatzsteuer und ${euro(vst)} Vorsteuer an. Berechne die Zahllast.`, [{ label: 'Zahllast', a: roundTo(ust - vst, 2), unit: '€' }],
          `Zahllast = Umsatzsteuer − Vorsteuer = ${euro(ust)} − ${euro(vst)} = ${euro(ust - vst)}. Sie wird an das Finanzamt abgeführt.`)
      }
    });
  },
  2: (r, item) => {
    const salary = r.step(2800, 4600, 100), payments = r.pick([12, 13, 13.5]), employer = r.step(20, 22, 0.5);
    const gross = roundTo(salary * payments, 2), extra = roundTo(gross * employer / 100, 2);
    return edit(item, {
      scenario: `Nordlicht besetzt eine Stelle im Service Desk neu. Das Bruttogehalt beträgt ${euro(salary)} im Monat bei ${de(payments)} Gehältern. Nimm einen Arbeitgeberanteil zur Sozialversicherung von ${de(employer)} % an.`,
      tasks: { 0: calcTask(8, 'Berechne die jährlichen Personalkosten der Stelle.', [{ label: 'Bruttojahresgehalt', a: gross, unit: '€' }, { label: 'Arbeitgeberanteil', a: extra, unit: '€' }, { label: 'Personalkosten', a: roundTo(gross + extra, 2), unit: '€' }],
        `${euro(salary)} · ${de(payments)} = ${euro(gross)}. · ${de(employer)} % = ${euro(extra)}. Summe ${euro(gross + extra)}.`) }
    });
  },
  3: (r, item) => {
    const sales = r.step(800000, 3000000, 50000), profit = roundTo(sales * r.step(0.04, 0.12, 0.005), 0), equity = r.step(400000, 1500000, 50000);
    const plan = r.step(30000, 80000, 1000), actual = roundTo(plan * r.step(0.85, 1.2, 0.01), 0);
    return edit(item, {
      scenario: `Die Geschäftsleitung will die Lage des Unternehmens mit Kennzahlen beurteilen. Die IT-Kosten waren mit ${euro(plan)} geplant, tatsächlich betrugen sie ${euro(actual)}.`,
      attachments: [{ title: 'Kennzahlen des Vorjahres', body: sheet(['Größe', 'Wert'], [['Umsatz', euro(sales)], ['Gewinn', euro(profit)], ['Eigenkapital', euro(equity)]]) }],
      tasks: {
        0: calcTask(8, 'Berechne Umsatz- und Eigenkapitalrentabilität aus Anlage 1.', [{ label: 'Umsatzrentabilität', a: roundTo(profit / sales * 100, 2), unit: '%', tol: 0.01 }, { label: 'Eigenkapitalrentabilität', a: roundTo(profit / equity * 100, 2), unit: '%', tol: 0.01 }],
          `Umsatzrentabilität = Gewinn ÷ Umsatz · 100 = ${de(profit / sales * 100, 2)} %. Eigenkapitalrentabilität = Gewinn ÷ Eigenkapital · 100 = ${de(profit / equity * 100, 2)} %.`),
        3: calcTask(6, 'Führe eine Abweichungsanalyse für die IT-Kosten durch: absolute und relative Abweichung (Überschreitung positiv).', [{ label: 'absolut', a: roundTo(actual - plan, 2), unit: '€' }, { label: 'relativ', a: roundTo((actual - plan) / plan * 100, 2), unit: '%', tol: 0.01 }],
          `${euro(actual)} − ${euro(plan)} = ${euro(actual - plan)}, das sind ${de((actual - plan) / plan * 100, 2)} % ${actual >= plan ? 'über' : 'unter'} Plan. Ursachen klären, etwa Mengen, Preise oder ungeplante Projekte.`)
      }
    });
  }
};
randomizeSet('dm-unterstuetzung-satz', supportPatches);
randomizeSet('ism-unterstuetzung-satz', supportPatches);
