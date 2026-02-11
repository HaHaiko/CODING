movie = {
   'title': 'The Dark Knight',
   'director': 'Christopher Nolan',
   'year': 2008
}
# print(movie['title'])
# print(movie['director'])
# print(movie['year'])

for key in movie:
    print(key, movie[key])

for key, value in movie.items():
    print(str(key) + " : " + str(value))