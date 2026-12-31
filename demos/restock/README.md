# IT-Nachschub bei Lieferverzug planen

Verspätet sich ein Lieferant, kann Zubehör ausgehen, bevor die neue Bestellung ankommt. Dieses kleine Werkzeug berechnet für vier fiktive Artikel, wie viele ganze Packungen die IT bestellen sollte und wo vorher ein Engpass droht.

[Demo öffnen (DE)](https://10rehaanrithwan-byte.github.io/demos/restock.html?lang=de) · [English demo](https://10rehaanrithwan-byte.github.io/demos/restock.html) · [Python-Code](restock.py) · [Tests](test_restock.py)

## In einer Minute ausprobieren

1. Stelle den Lieferverzug auf **+3** Tage. Der Vorschlag steigt von 10 auf 46 Stück.
2. Wähle **Adapter**. Bis zur Lieferung fehlen 21 Stück. Eine reguläre Bestellung kommt dafür zu spät, also Umlagerung oder Expresslieferung prüfen.
3. Entferne das Häkchen bei **Bestätigte Zugänge einrechnen**. Der Vorschlag steigt auf 63 Stück.

## Berechnung

| Größe | Formel | Adapter bei 3 Tagen Verzug |
|---|---|---:|
| Bestandsposition | Lagerbestand − Reservierungen + Zugänge | 40 − 7 + 0 = 33 |
| Zielbestand | Tagesbedarf × (Lieferzeit + Verzug) + Sicherheitsbestand | 6 × (6 + 3) + 4 = 58 |
| Fehlmenge | Zielbestand − Bestandsposition | 25 |
| Bestellung | auf ganze Packungen aufgerundet | 3 × 10 = 30 |

## Lokal starten

Python 3.10 oder neuer genügt. Es werden keine externen Pakete benötigt.

~~~sh
python restock.py 3
python restock.py 3 --exclude-inbound --json
python restock.py 7 --csv
python -m unittest -v
~~~

Die Tests prüfen alle 30 Szenarien (0 bis 14 Tage Verzug, mit und ohne Zugänge), ein nachgerechnetes Beispiel und ungültige Eingaben.

## Grenzen

Der Tagesbedarf ist konstant, und berücksichtigte Zugänge treffen rechtzeitig ein. Preise, Budgets und Lagergrenzen fehlen. Die Demo löst keine Bestellung aus. Der Einkauf prüft die Termine und gibt jede Bestellung frei.
