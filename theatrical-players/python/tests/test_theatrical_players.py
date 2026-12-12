# Adapted from https://github.com/emilybache/Theatrical-Players-Refactoring-Kata
# MIT License, see LICENSES/theatrical-players-MIT.txt

import pytest

from kata.theatrical_players import Invoice, Play, statement


def test_prints_a_statement() -> None:
    plays: dict[str, Play] = {
        "hamlet": {"name": "Hamlet", "type": "tragedy"},
        "as-like": {"name": "As You Like It", "type": "comedy"},
        "othello": {"name": "Othello", "type": "tragedy"},
    }
    invoice: Invoice = {
        "customer": "BigCo",
        "performances": [
            {"play_id": "hamlet", "audience": 55},
            {"play_id": "as-like", "audience": 35},
            {"play_id": "othello", "audience": 40},
        ],
    }

    assert statement(invoice, plays) == (
        "Statement for BigCo\n"
        " Hamlet: $650.00 (55 seats)\n"
        " As You Like It: $580.00 (35 seats)\n"
        " Othello: $500.00 (40 seats)\n"
        "Amount owed is $1,730.00\n"
        "You earned 47 credits\n"
    )


def test_rejects_unknown_play_types() -> None:
    plays: dict[str, Play] = {"henry-v": {"name": "Henry V", "type": "history"}}
    invoice: Invoice = {
        "customer": "BigCo",
        "performances": [{"play_id": "henry-v", "audience": 53}],
    }

    with pytest.raises(ValueError, match="unknown type: history"):
        statement(invoice, plays)
