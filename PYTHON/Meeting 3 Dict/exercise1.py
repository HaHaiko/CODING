birthday = {
    'Andrew' : '21-04-2008',
    'Angela' : '11-01-2008',
    'Evan' : '23-12-2008',
    'Nicholas' : '25-05-2008',
}
print(birthday)
birthday['Angela'] = '10-01-2008'
print(birthday.keys())
print(birthday.values())
birthday.update({'Semi':'21-11-07'})
birthday.pop('Evan')
print(birthday)