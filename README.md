# AzubiWerk

A German-language web app with a searchable catalog of dual apprenticeships and weekly training reports with PDF export. The seven IT-Ausbildung options include shared AP1 lessons and practice, track-specific AP2 lessons and exercises, shared Wirtschafts- und Sozialkunde training, and timed mock exams. Each of the 319 other occupations has an occupation-specific short lesson, a shared lesson by work area, and a starter case with three open questions and example answers. Every short lesson includes a knowledge check with a worked answer. The app also links to the official BIBB profiles.

## Exam simulations

All seven IT profiles include a shared four-block, 100-point AP1 simulation, separate AP2 written practice sets, an extended WiSo set, and a 30-minute presentation and Fachgespräch rehearsal. New simulations have separate saved attempts.

Kaufmann/-frau für Büromanagement includes timed practice across all four exam areas, a downloadable spreadsheet input for Teil 1, and an oral rehearsal for the Einkauf und Logistik elective. Its practice sets are compact. The app links to the applicable IHK requirements.

## Run locally

From the repository folder, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://127.0.0.1:8000) in your browser. The app uses plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Data

The selected Ausbildung, exam attempts, and weekly reports are stored in the browser. The exam tasks are original practice material. The app can export a weekly report as a PDF and download a recurring Friday reminder as a calendar file.

The occupation catalog uses the [BIBB online register](https://www.bibb.de/dienst/berufesuche/de/index_berufesuche.php/legal_basis/) as of December 4, 2026. The four Fachinformatik specializations are listed separately in the app.
