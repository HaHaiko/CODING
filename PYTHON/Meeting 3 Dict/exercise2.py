grocery = {
    'Banana': 1,
    'Grapes': 2,
    'Apple': 2.4,
    'Milk': 5,
}

print(grocery)
banana = grocery.get('Banana')
apel = grocery.get('Apple')
total = 2*banana + 3*apel
print(total)

grocery.update({'Chocolate': 7})
print(grocery)