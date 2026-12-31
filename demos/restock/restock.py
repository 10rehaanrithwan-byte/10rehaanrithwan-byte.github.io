"""Operations Lab 12 | Offline, synthetic IT stock planner. Python 3.10+.

python restock.py 3
python restock.py 3 --exclude-inbound --json
No purchase orders are sent. A person reviews every recommendation.
"""
import argparse
import csv
import json
import sys
from dataclasses import asdict, dataclass


@dataclass(frozen=True)
class Part:
    item: str
    on_hand: int
    inbound: int
    reserved: int
    daily: int
    lead: int
    safety: int
    pack: int


PARTS = (
    Part("Dock", 26, 4, 2, 4, 5, 5, 5),
    Part("Adapter", 40, 0, 7, 6, 6, 4, 10),
    Part("Headset", 14, 12, 4, 3, 5, 4, 6),
    Part("Mouse", 65, 10, 5, 5, 7, 5, 10),
)


def validate(delay, include_inbound):
    if type(delay) is not int or not 0 <= delay <= 14:
        raise ValueError("Choose 0 to 14 whole days of delay")
    if type(include_inbound) is not bool:
        raise ValueError("Inbound flag must be Boolean")


def order(part, delay, include_inbound=True):
    validate(delay, include_inbound)
    row = asdict(part)
    if not isinstance(part.item, str) or not part.item.strip():
        raise ValueError("Item name is required")
    if any(type(n) is not int or n < 0 for k, n in row.items() if k != 'item') or part.pack == 0:
        raise ValueError("Use non-negative whole numbers and a positive pack size")
    counted = part.inbound if include_inbound else 0
    position = part.on_hand - part.reserved + counted
    days = part.lead + delay
    demand = days * part.daily
    target = demand + part.safety
    gap = max(0, target - position)
    packs = (gap + part.pack - 1) // part.pack
    units = packs * part.pack
    # A new standard order cannot resolve a shortage before its arrival.
    uncovered = max(0, demand - position)
    return dict(row, counted=counted, position=position, days=days, demand=demand,
                target=target, gap=gap, packs=packs, units=units,
                rounding=units-gap, uncovered=uncovered)


def plan(delay=0, include_inbound=True, parts=PARTS):
    validate(delay, include_inbound)
    rows = [order(part, delay, include_inbound) for part in parts]
    if len({r["item"] for r in rows}) != len(rows):
        raise ValueError("Duplicate item")
    return dict(delay=delay, include_inbound=include_inbound,
                units=sum(r["units"] for r in rows),
                packs=sum(r["packs"] for r in rows),
                review=sum(r["gap"] > 0 for r in rows),
                urgent=sum(r["uncovered"] > 0 for r in rows), rows=rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('delay', type=int, nargs='?', default=0, choices=range(15))
    parser.add_argument('--exclude-inbound', action='store_true', help='Ignore open deliveries')
    fmt = parser.add_mutually_exclusive_group()
    fmt.add_argument('--json', action='store_true')
    fmt.add_argument('--csv', action='store_true')
    args = parser.parse_args()
    result = plan(args.delay, not args.exclude_inbound)
    if args.json:
        print(json.dumps(result, indent=2))
    elif args.csv:
        fields = ['delay', 'include_inbound', *result['rows'][0]]
        writer = csv.DictWriter(sys.stdout, fieldnames=fields, lineterminator='\n')
        writer.writeheader()
        for row in result['rows']:
            writer.writerow(dict(row, delay=args.delay, include_inbound=int(not args.exclude_inbound)))
    else:
        print(f"{result['units']} units for review | Packs {result['packs']} | Items at risk before delivery {result['urgent']}")
        print("Item | Position | Target | Gap | Packs | Units | Uncovered before delivery")
        for r in result['rows']:
            print(*(r[k] for k in ('item','position','target','gap','packs','units','uncovered')), sep=" | ")


if __name__ == '__main__':
    main()
