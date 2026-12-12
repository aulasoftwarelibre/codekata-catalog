// Adapted from https://github.com/emilybache/GildedRose-Refactoring-Kata
// MIT License, see LICENSES/gilded-rose-MIT.txt

// Remove this line when you finish refactoring
/* oxlint-disable max-classes-per-file, no-lonely-if, unicorn/no-lonely-if, unicorn/no-negated-condition */

export class Item {
  name: string
  sellIn: number
  quality: number

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name
    this.sellIn = sellIn
    this.quality = quality
  }
}

export class GildedRose {
  items: Item[]

  constructor(items: Item[] = []) {
    this.items = items
  }

  updateQuality(): Item[] {
    for (const item of this.items) {
      if (
        item.name !== 'Aged Brie' &&
        item.name !== 'Backstage passes to a TAFKAL80ETC concert'
      ) {
        if (item.quality > 0) {
          if (item.name !== 'Sulfuras, Hand of Ragnaros') {
            item.quality -= 1
          }
        }
      } else {
        if (item.quality < 50) {
          item.quality += 1
          if (item.name === 'Backstage passes to a TAFKAL80ETC concert') {
            if (item.sellIn < 11) {
              if (item.quality < 50) {
                item.quality += 1
              }
            }
            if (item.sellIn < 6) {
              if (item.quality < 50) {
                item.quality += 1
              }
            }
          }
        }
      }
      if (item.name !== 'Sulfuras, Hand of Ragnaros') {
        item.sellIn -= 1
      }
      if (item.sellIn < 0) {
        if (item.name !== 'Aged Brie') {
          if (item.name !== 'Backstage passes to a TAFKAL80ETC concert') {
            if (item.quality > 0) {
              if (item.name !== 'Sulfuras, Hand of Ragnaros') {
                item.quality -= 1
              }
            }
          } else {
            item.quality -= item.quality
          }
        } else {
          if (item.quality < 50) {
            item.quality += 1
          }
        }
      }
    }

    return this.items
  }
}
