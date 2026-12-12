import { expect, it } from 'vitest'

import { GildedRose, Item } from './gilded-rose.ts'

// Replace this test with your first one
it('is ready to start', () => {
  const [item] = new GildedRose([new Item('foo', 0, 0)]).updateQuality()

  expect(item?.name).toBe('foo')
})
