class Checkout:
    def scan(self, item: str) -> None:
        raise NotImplementedError

    def total(self) -> int:
        raise NotImplementedError
