from kata.gilded_rose import GildedRose, Item


# Replace this test with your first one
def test_is_ready_to_start() -> None:
    items = [Item("foo", 0, 0)]

    GildedRose(items).update_quality()

    assert items[0].name == "foo"
