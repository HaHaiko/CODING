import random

subjects =("Math","Science","English", "History", "Art")
print(subjects)
print(len(subjects))

print(len(subjects))
print(subjects[1])
print(subjects[0:2])
print("Python" in subjects)
print("Java" in subjects)

sirkel = ("Bapuk","Gerilya","Gasquad", "Makineko", "Pantat Panda")
print(len(sirkel))
print(f'I love {sirkel[2]} and {sirkel[3]}')

circle = list(sirkel)
circle[4] = "Nikedana"
sirkel = tuple(circle)
print(sirkel)

friend_list = ['Brian','Cia','Petter','Drake']
random_name = random.choice(friend_list)