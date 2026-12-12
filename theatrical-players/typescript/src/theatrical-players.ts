// Adapted from https://github.com/emilybache/Theatrical-Players-Refactoring-Kata
// MIT License, see LICENSES/theatrical-players-MIT.txt

export interface Play {
  name: string
  type: string
}

export interface Performance {
  playId: string
  audience: number
}

export interface Invoice {
  customer: string
  performances: Performance[]
}

export function statement(
  invoice: Invoice,
  plays: Record<string, Play>
): string {
  let totalAmount = 0
  let volumeCredits = 0
  let result = `Statement for ${invoice.customer}\n`
  const dollars = new Intl.NumberFormat('en-US', {
    currency: 'USD',
    minimumFractionDigits: 2,
    style: 'currency',
  })

  for (const perf of invoice.performances) {
    const play = plays[perf.playId]
    if (!play) {
      throw new Error(`unknown play: ${perf.playId}`)
    }
    let thisAmount = 0
    switch (play.type) {
      case 'tragedy': {
        thisAmount = 40_000
        if (perf.audience > 30) {
          thisAmount += 1000 * (perf.audience - 30)
        }
        break
      }
      case 'comedy': {
        thisAmount = 30_000
        if (perf.audience > 20) {
          thisAmount += 10_000 + 500 * (perf.audience - 20)
        }
        thisAmount += 300 * perf.audience
        break
      }
      default: {
        throw new Error(`unknown type: ${play.type}`)
      }
    }
    // add volume credits
    volumeCredits += Math.max(perf.audience - 30, 0)
    // add extra credit for every five comedy attendees
    if (play.type === 'comedy') {
      volumeCredits += Math.floor(perf.audience / 5)
    }
    // print line for this order
    result += ` ${play.name}: ${dollars.format(thisAmount / 100)} (${perf.audience} seats)\n`
    totalAmount += thisAmount
  }
  result += `Amount owed is ${dollars.format(totalAmount / 100)}\n`
  result += `You earned ${volumeCredits} credits\n`
  return result
}
