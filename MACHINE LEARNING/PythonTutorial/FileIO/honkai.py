# csv
import csv 

honkai = []

with open("honkai.csv") as file:
    reader = csv.DictReader(file)
    for row in reader:
        honkai.append({"name": row["name"], "house": row["house"], "gender": row["gender"]})



for hon in sorted(honkai, key=lambda hon: hon["name"]):
    print(f"{hon['name']} is a {hon['house']} and they're a {hon['gender']}")