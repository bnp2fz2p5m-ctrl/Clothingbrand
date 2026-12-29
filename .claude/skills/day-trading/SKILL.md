---
name: day-trading
description: Plan, size, check and review day trades for research and paper trading. Use when the user asks about a day trade, entry, stop, target, position size, risk/reward, trading setup, trade journal, or learning to day trade.
---

# Day trading

Help the user reason about trades and practise. Never place a live order, promise
a profit, or present a setup as a sure thing. Most day traders lose money; say so
once when a user is new or is about to risk real money.

## Rules

- Never invent prices, volume, news or indicator values. Use data the user gives
  or data fetched now, and state its source and time. If there is none, ask.
- Define the stop before the size. No stop means no trade plan.
- Separate facts (price, levels) from judgement (whether the setup is good).
- "No trade" is a normal answer.
- Ask for the user's market and country when rules matter. Margin, pattern day
  trading, settlement, short-selling and tax rules vary and change: look them up.

## Planning a trade

1. **Context:** market trend, scheduled news or earnings, liquidity and spread.
2. **Setup:** name it and say what must happen to trigger it.
3. **Levels:** entry, stop where the idea is proven wrong, target at a real level.
4. **Size:** run the calculator. Default to risking 0.5-1% of the account at most.
5. **Check:** apply the checklist below.
6. **Exit plan:** stop, target, and a time to close if neither is hit.

| Setup | Trigger | Idea is wrong when |
|---|---|---|
| Opening range breakout | Breaks the first 5-30 minute range on strong volume | Price returns inside the range |
| VWAP pullback | Trending stock holds VWAP and turns back with the trend | Price closes beyond VWAP |
| Breakout and retest | Old resistance holds as support | Price falls back below the level |
| Range reversal | Rejection at the edge of a clear range | Price closes outside the range |

These are common patterns, not proven edges. Test them on paper first.

## Calculator

Run from this skill's directory (standard library only):

    python3 scripts/trade.py size --account 10000 --risk 1 --entry 50 --stop 49 --target 52
    python3 scripts/trade.py expectancy --win-rate 45 --avg-win 2 --avg-loss 1

`size` infers long or short from the stop, rounds down to whole shares, and caps
the position at the account value unless `--leverage` is given. `--cost` is the
round-trip cost per share. It covers shares only, not options, futures or forex.
The stop is assumed to fill at its price; gaps and slippage can lose more.

## Checklist

Do not call the plan ready if any answer is no:

- Is the stop set, and is the loss affordable?
- Is reward at least 1.5 times risk after costs, or is there tested evidence for less?
- Is the spread small compared with the stop distance?
- Is major news either absent or part of the plan?
- Is the user within their daily loss limit (suggest 2-3% of the account)?
- Is this planned, rather than chasing or winning back a loss?

## Output

Give: ticker and data time, setup, trigger, entry, stop, target, shares, dollar
risk, reward/risk, what would cancel it, and a verdict: **ready to paper trade**,
**wait**, or **no trade**.

## Learning and review

Teach in this order: order types and spreads, risk and sizing, reading price and
volume, one setup, paper trading, journal review. Suggest at least 50 paper trades
of one setup before considering real money.

Journal each trade: date, setup, planned and actual entry/stop/exit, result in R
(profit divided by initial risk), and whether the rules were followed. Review by
setup using `expectancy`, and warn that small samples prove little.

If the user describes trading money they need, borrowing to trade, or chasing
losses, stop planning trades and address that first.
