cart = ['apple', 'banana', 'milk', 'bread']

print(cart[2:5])
cart[1] = 'orange'
print(cart)


a = [90, 88, 70, 98, 82, 90]
i = 0
a.insert(3, 85)
print(a)

a_count = a.count(90)
print(f'90 ada: {a_count}')

a.pop(5)
print(a)

identify = [ #List terluar
    ["Mark", 12, 'Reading'], #Di dalamnya ada list lainnya. 
    ['Joe', 16, 'Football'],
    ['Shabrina', 15, 'Cooking'],
    ['Aaron', 19, 'Coding']
]

identify[2][2] = 'Writing'
identify.append(['Samuel', 19, 'Singing'])
print(f'Hello my name is {identify[1][0]}, Im {identify[1][1]} years old, I love {identify[1][2]}')