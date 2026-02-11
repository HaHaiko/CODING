import string
import random
print("Welcome to Email Generator!")

adjectives_list = ["sleepy", "slow", "fluffy", "red", "yellow", "green", "blue"]
nouns_list = ["Dinosaur", "Ball", "Dragon", "Hammer", "Apple", "Duck", "Panda"]


adjective = random.choice(adjectives_list)
noun = random.choice(nouns_list)
number = random.randrange(0,100)

password = adjective + noun + str(number) + "@gmail.com"
print("Recommended password: " + password)