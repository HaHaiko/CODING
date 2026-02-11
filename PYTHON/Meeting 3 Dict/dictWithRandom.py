import random


# List of dictionaries representing movies
movies = [
   {
       "title": "The Shawshank Redemption",
       "genre": "Drama",
       "year": 1994,
       "director": "Frank Darabont",
       "rating": 9.3,
   },
   {
       "title": "The Godfather",
       "genre": "Crime",
       "year": 1972,
       "director": "Francis Ford Coppola",
       "rating": 9.2,
   },
   {
       "title": "The Dark Knight",
       "genre": "Action",
       "year": 2008,
       "director": "Christopher Nolan",
       "rating": 9.0,
   },
   {
       "title": "Pulp Fiction",
       "genre": "Crime",
       "year": 1994,
       "director": "Quentin Tarantino",
       "rating": 8.9,
   },
   {
       "title": "Forrest Gump",
       "genre": "Drama",
       "year": 1994,
       "director": "Robert Zemeckis",
       "rating": 8.8,
   },
]

new_movie = {
    'title': input("Enter the title of the movie: "),
    'genre': input("Enter the genre of the movie: "),
    'year': int(input("Enter the year of release: ")),
    'director': input("Enter the director's name: "),
    'rating': float(input("Enter the rating (0-10): "))
}

movies.append(new_movie)
random_movie = random.choice(movies)

print(random_movie)