# IT-Inventur mit manueller Freigabe

Nach einem Gerätewechsel steht im Inventar oft noch das alte Team. Dieses kleine Werkzeug vergleicht zwei CSV-Exporte und markiert Fälle, die die IT prüfen muss. Die Originaldaten bleiben unverändert.

[Demo öffnen](https://10rehaanrithwan-byte.github.io/demos/inventory.html) · [Python-Code mit sieben Tests](inventory.py)

## In einer Minute ausprobieren

1. **NB-102** wechselt vom Vertrieb zum Einkauf. Im Beispiel liegt ein Übergabebeleg vor. Bestätige die Seriennummer und wähle **Freigeben**. Ohne Beleg wählst du **Zurückstellen**.
2. **NB-104** kommt im Scan zweimal vor. Beide Zuordnungen bleiben sichtbar. Die Freigabe ist gesperrt, bis die Quelle korrigiert ist.
3. Lade den JSON-Prüfbericht herunter. Eine Freigabe dokumentiert die Entscheidung. Sie ändert keine Gerätedaten.

Der Abgleich ignoriert äußere Leerzeichen und Großschreibung. Nur ein eindeutiger Teamwechsel kann freigegeben werden. Fehlende Geräte, leere Teamfelder und doppelte Seriennummern bleiben gesperrt. Ungültige Seriennummern stoppen den Import. Ein erneuter Abgleich verwirft alle bisherigen Entscheidungen.

## Wie viel Zeit spart das?

**Rechenbeispiel mit 100 Geräten und fünf Prüffällen**

| Arbeitsschritt | Von Hand | Mit Abgleich |
|---|---:|---:|
| Listen vergleichen bzw. laden und prüfen | 100 × 30 s = 50 min | 3 min |
| Fünf Ausnahmen einzeln klären | 5 × 2 min = 10 min | 5 × 2 min = 10 min |
| Gesamt | 60 min | 13 min |

Die angenommene Ersparnis beträgt **47 Minuten je Durchlauf**. Diese Schätzung beruht auf Beispielzeiten. Eine Messung im Betrieb steht aus.

## Lokal starten

Python 3.10 oder neuer genügt. Die Beispieldaten sind im Skript enthalten.

~~~sh
python inventory.py
python inventory.py --review
python inventory.py --test
~~~

Für eigene Testlisten verwende `python inventory.py --register bestand.csv --scan scan.csv --review`. Beide UTF-8-Dateien brauchen dieselbe Spaltenfolge. Komma oder Semikolon sind erlaubt. Anführungszeichen und Trennzeichen in Feldwerten werden nicht unterstützt.

~~~csv
serial,assigned_to
NB-102,Vertrieb
~~~

Das Skript schreibt den Bericht als JSON auf die Standardausgabe. Die Webversion setzt dieselben Regeln lokal in JavaScript um. Die Demo arbeitet mit fiktiven Daten und hat weder Benutzeranmeldung noch eine Verbindung zu einem Inventarsystem.
