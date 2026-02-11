import random

saving = 0
week = 0

while saving < 100:
    saving += 10
    week += 1

print("It will take", week, "weeks for the money to reach $100.")

secret_number = random.randint(1,10)

guess = None

while guess != secret_number:
    guess = int(input("Guess a number between 1 and 10: "))

print("Congratulations! Your guess is correct.")