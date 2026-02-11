import csv

name = input("What's your name? ")
home = input("Where's your home? ")
gender = input("What's your gender? ")

with open("students.csv", "a") as file:
    writer = csv.DictWriter(file, fieldnames=["name", "home","gender"])
    writer.writerow({"name": name, "home": home, "gender": gender})