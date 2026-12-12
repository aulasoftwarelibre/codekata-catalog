class Character:
    def deal_damage(self, target: Character, amount: int) -> None:
        raise NotImplementedError

    def heal(self, target: Character, amount: int) -> None:
        raise NotImplementedError
