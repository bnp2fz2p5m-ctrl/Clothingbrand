#!/usr/bin/env python3
"""Position size and expectancy calculator. Places no orders."""
import argparse
import math


def positive(text):
    value = float(text)
    if not math.isfinite(value) or value <= 0:
        raise argparse.ArgumentTypeError("must be a positive number")
    return value


def nonnegative(text):
    value = float(text)
    if not math.isfinite(value) or value < 0:
        raise argparse.ArgumentTypeError("must be zero or more")
    return value


def percent(text):
    value = nonnegative(text)
    if value > 100:
        raise argparse.ArgumentTypeError("must be between 0 and 100")
    return value


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    s = sub.add_parser("size")
    for name in ("account", "entry", "stop", "target"):
        s.add_argument("--" + name, type=positive, required=True)
    s.add_argument("--risk", type=percent, default=1, help="percent of account")
    s.add_argument("--cost", type=nonnegative, default=0, help="round trip, per share")
    s.add_argument("--leverage", type=positive, default=1)
    e = sub.add_parser("expectancy")
    e.add_argument("--win-rate", type=percent, required=True)
    e.add_argument("--avg-win", type=positive, required=True, help="in R")
    e.add_argument("--avg-loss", type=positive, required=True, help="in R")
    a = parser.parse_args()

    if a.command == "expectancy":
        p = a.win_rate / 100
        print(f"Expectancy: {p * a.avg_win - (1 - p) * a.avg_loss:+.2f}R per trade")
        print(f"Break-even win rate: {100 * a.avg_loss / (a.avg_win + a.avg_loss):.1f}%")
        return

    if a.entry == a.stop:
        parser.error("entry and stop must differ")
    side = 1 if a.stop < a.entry else -1
    if (a.target - a.entry) * side <= 0:
        parser.error("target must be on the opposite side of entry from the stop")
    loss = abs(a.entry - a.stop) + a.cost
    gain = abs(a.target - a.entry) - a.cost
    by_risk = math.floor(a.account * a.risk / 100 / loss + 1e-9)
    by_cash = math.floor(a.account * a.leverage / a.entry + 1e-9)
    shares = min(by_risk, by_cash)
    print(f"Side: {'long' if side == 1 else 'short'}")
    print(f"Shares: {shares}" + (" (limited by buying power)" if by_cash < by_risk else ""))
    print(f"Position value: {shares * a.entry:.2f}")
    print(f"Loss at stop: {shares * loss:.2f}")
    print(f"Profit at target: {shares * gain:.2f}")
    print(f"Reward/risk after costs: {gain / loss:.2f}")
    if shares == 0:
        print("No trade: one share exceeds the risk or buying power limit.")


if __name__ == "__main__":
    main()
