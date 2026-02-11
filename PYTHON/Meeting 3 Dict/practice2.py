games = {
    'title': 'Genshin Impact', 
    'genre': 'Action RPG',
    'release_year': 2020,
    'rating': 8.5
}

print(games.get('title')) # akses isi dari title
print(games.keys()) # memberikan daftar keys
print(games.values()) # memberikan isi dari keys

games.update({'publisher': 'Hoyoverse'}) # menambah keys dan values
print(games)

games_copy = games.copy() # copy dictionary
print(games_copy)

games_copy.pop('publisher') # hapus key publisher dan isinya
print(games_copy)

games_copy.popitem() # hapus key plg terakhir dalam dict
print(games_copy)

games_copy.clear() # hapus semua isi dict
print(games_copy)