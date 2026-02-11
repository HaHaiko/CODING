#len, dict, None

students = ["Hermione", "Harry", "Ron"]


#for student in students:
    #print(student)

for i in range(len(students)):
    print(i + 1, students[i])

#for i in range(len(students)):
    #print(students[1])

honkai = {
    "Elysia": "Flame-chaser",
    "Sirin": "Herrscher",
    "Durandal": "Valkyrie"
}

for hon in honkai:
    print(hon, honkai[hon], sep=", ")

ocs = [
    {"name": "Nicole", "race": "Herrscher", "Weapon": "Polearm"},
    {"name": "Lucy", "race": "Herrsher", "Weapon": "Whip"},
    {"name": "Nycteria", "race": "Outer God", "Weapon": None},
    {"name": "Aisha", "race": "Herrscher", "Weapon": "Blood"}
]

for oc in ocs:
    print(oc["name"], oc["race"], oc["Weapon"], sep=", ")