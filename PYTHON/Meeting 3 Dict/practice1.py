movie = {
    'title': 'Jumanji : The Next Level',
    'director': 'Christopher Nolan',
    'release_year': 2019,
    'rating': 8.6,
    'genres': ['Adventure', 'Family', 'Comedy']
}

movie_2 = {
    'title': 'Frozen II', 
    'director': 'Anurag Kashyap',
    'release_year': 2019,
    'rating': 8.1,
    'genres': ['Animation', 'Adventure', 'Comedy']
}

print(movie["title"]) #menampilkan isi dari title

movie.update({'viewers': 44324578}) #menambah keys dan values
movie['genres'] = "Horror" #mengubah isi dari sebuah key
del movie['release_year'] #menghapus release year

