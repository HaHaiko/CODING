#import, from, random.radint, random.shuffle, statistics

import random

coin = random.choice(["heads", "tails"])
print(coin)

number = random.randint(1,10)
print(number)

cards = ["jack", "king" "queen"]
random.shuffle(cards)
for card in cards:
    print(card)