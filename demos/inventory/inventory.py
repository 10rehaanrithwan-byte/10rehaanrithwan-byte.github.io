"""IT-Inventur mit manueller Freigabe. Python 3.10+, keine externen Pakete."""
import argparse
import json
import re
import sys
import unittest
from pathlib import Path

REGISTER = """serial,assigned_to
NB-101,Support
NB-102,Vertrieb
NB-103,Logistik
NB-104,Support
NB-106,Marketing
NB-107,Einkauf
NB-108,Personal"""

SCAN = """serial,assigned_to
 nb-101 ,support
NB-102,Einkauf
NB-104,Support
nb-104,Vertrieb
NB-105,Logistik
NB-106,
NB-107,Einkauf
NB-108,Personal"""


def read_list(text):
    """Bewusst einfaches CSV-Format ohne Anführungszeichen oder eingebettete Trenner."""
    lines = text.lstrip("\ufeff").strip().splitlines()
    if not lines or lines[0].strip() not in ("serial,assigned_to", "serial;assigned_to"):
        raise ValueError("Kopfzeile serial,assigned_to fehlt.")
    sep = lines[0].strip()[6]
    records = {}
    for number, line in enumerate(lines[1:], 2):
        if not line.strip():
            continue
        if line.count(sep) != 1 or '"' in line:
            raise ValueError(f"Zeile {number}: Zwei unquotierte Spalten erwartet.")
        raw, team = (value.strip() for value in line.split(sep))
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,39}", raw):
            raise ValueError(f"Zeile {number}: Seriennummer fehlt oder ist ungültig.")
        if len(team) > 60 or any(c in team for c in ",;\t"):
            raise ValueError(f"Zeile {number}: Ungültiger Teamname.")
        records.setdefault(raw.upper(), []).append(team)
    if not records:
        raise ValueError("Keine Geräte gefunden.")
    return records


def compare(register, scan):
    """Eine Ergebniszeile je Seriennummer, auch bei Mehrfachtreffern."""
    for serial in sorted(register.keys() | scan.keys()):
        old, new = register.get(serial, []), scan.get(serial, [])
        if len(old) > 1 or len(new) > 1:
            status = "Duplikat"
        elif not old:
            status = "Nicht im Bestand"
        elif not new:
            status = "Nicht im Scan"
        elif not old[0] or not new[0]:
            status = "Team fehlt"
        elif old[0].lower() != new[0].lower():
            status = "Teamwechsel"
        else:
            status = "OK"
        yield dict(serial=serial, bestand=old, scan=new, status=status)


def review(rows, ask=None):
    """Nur eindeutige Wechsel können nach Einzelprüfung freigegeben werden."""
    report = []
    for row in rows:
        decision = "Keine Änderung" if row["status"] == "OK" else "Gesperrt"
        if row["status"] == "Teamwechsel":
            decision = "Offen"
            if ask is not None:
                key = row["serial"]
                text = f'{key}: {row["bestand"][0]} → {row["scan"][0]}'
                reply = ask(f"{text}. Übergabebeleg geprüft? Zur Freigabe {key} eingeben, sonst Enter: ")
                decision = "Freigegeben" if reply.strip() == key else "Zurückgestellt"
        report.append({**row, "entscheidung": decision})
    return report


class Checks(unittest.TestCase):
    def setUp(self):
        self.rows = list(compare(read_list(REGISTER), read_list(SCAN)))

    def test_example(self):
        self.assertEqual([r["status"] for r in self.rows],
                         ["OK", "Teamwechsel", "Nicht im Scan", "Duplikat",
                          "Nicht im Bestand", "Team fehlt", "OK", "OK"])

    def test_duplicate_on_either_side(self):
        for a, b in [(["X", "X"], ["Y"]), (["Y"], ["X", "X"]), ([], ["X", "X"])]:
            row = next(compare({"A": a}, {"A": b}))
            self.assertEqual(row["status"], "Duplikat")

    def test_normalization(self):
        self.assertEqual(read_list("\ufeffserial;assigned_to\n nb-1 ; Team A "), {"NB-1": ["Team A"]})

    def test_bad_input(self):
        for case in ("", "serial,assigned_to", "id,owner\nA,B", "serial,assigned_to\n,X",
                     "serial,assigned_to\nA,B,C", 'serial,assigned_to\n"A",B'):
            with self.subTest(case=case), self.assertRaises(ValueError):
                read_list(case)

    def test_default_no_approval(self):
        self.assertFalse(any(r["entscheidung"] == "Freigegeben" for r in review(self.rows)))

    def test_explicit_decision_only(self):
        calls = []
        result = review(self.rows, lambda prompt: calls.append(prompt) or "NB-102")
        self.assertEqual(len(calls), 1)
        self.assertEqual([r["serial"] for r in result if r["entscheidung"] == "Freigegeben"], ["NB-102"])
        self.assertEqual(sum(r["entscheidung"] == "Gesperrt" for r in result), 4)

    def test_wrong_serial(self):
        self.assertEqual(review(self.rows, lambda _: "NB-101")[1]["entscheidung"], "Zurückgestellt")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--register", type=Path)
    parser.add_argument("--scan", type=Path)
    parser.add_argument("--review", action="store_true", help="Teamwechsel einzeln prüfen")
    parser.add_argument("--test", action="store_true", help="Selbsttests ausführen")
    args = parser.parse_args()
    if args.test:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(Checks)
        return int(not unittest.TextTestRunner(verbosity=2).run(suite).wasSuccessful())
    if bool(args.register) != bool(args.scan):
        parser.error("--register und --scan zusammen angeben")
    try:
        registers = read_list(args.register.read_text(encoding="utf-8") if args.register else REGISTER)
        scans = read_list(args.scan.read_text(encoding="utf-8") if args.scan else SCAN)
    except (OSError, ValueError) as error:
        parser.error(str(error))

    def prompt(text):
        print(text, end="", file=sys.stderr, flush=True)
        return sys.stdin.readline()

    rows = review(compare(registers, scans), prompt if args.review else None)
    print(json.dumps(rows, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
