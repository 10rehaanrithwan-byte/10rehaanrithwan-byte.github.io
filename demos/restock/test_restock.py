"""Run from this folder: python -m unittest -v"""
import unittest

from restock import PARTS, Part, order, plan


class RestockTest(unittest.TestCase):
    def test_all_scenarios(self):
        for include in (True, False):
            for delay in range(15):
                for part, row in zip(PARTS, plan(delay, include)["rows"]):
                    with self.subTest(item=part.item, delay=delay, inbound=include):
                        self.assertEqual(row["units"] % part.pack, 0)
                        self.assertGreaterEqual(row["position"] + row["units"], row["target"])
                        self.assertLess(row["rounding"], part.pack)

    def test_known_plan(self):
        row = order(PARTS[1], 3)
        self.assertEqual((row["position"], row["target"], row["gap"]), (33, 58, 25))
        self.assertEqual((row["packs"], row["units"], row["uncovered"]), (3, 30, 21))
        self.assertEqual(plan(3)["units"], 46)

    def test_exact_target_needs_no_order(self):
        row = order(Part("Cable", 12, 0, 0, 2, 5, 2, 5), 0)
        self.assertEqual((row["gap"], row["units"]), (0, 0))

    def test_longer_delay_never_reduces_order(self):
        totals = [plan(delay)["units"] for delay in range(15)]
        self.assertEqual(totals, sorted(totals))

    def test_invalid_input(self):
        for delay in (-1, 15, 2.5, True):
            with self.subTest(delay=delay), self.assertRaises(ValueError):
                plan(delay)
        with self.assertRaises(ValueError):
            order(Part("Cable", 1, 0, 0, 1, 1, 1, 0), 0)
        with self.assertRaises(ValueError):
            plan(0, parts=(PARTS[0], PARTS[0]))


if __name__ == "__main__":
    unittest.main()
