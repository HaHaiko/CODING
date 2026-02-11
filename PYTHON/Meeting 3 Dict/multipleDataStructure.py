games = {
   'rpg' : ['The Witcher 3', 'Cyberpunk 2077', 'Dark Souls 3', 'Elden Ring'],
   'action' : ['Call of Duty', 'Battlefield', 'Counter Strike'],
   'adventure' : ['Assassin Creed', 'Uncharted', 'The Last of Us'],
}

print("My favorite RPG game is " + games['rpg'][3])
print("My favorite RPG game is " + games['action'][2])
print("My favorite RPG game is " + games['adventure'][1])

games['adventure'].append('God of War')
games['adventure'].append('Horizon Zero Dawn')
games['rpg'].append('Honkai:Star Rail')
print(games['adventure'])
print(games['rpg'])