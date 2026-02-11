songs = [
    {
       "title" : "Bohemian Rhapsody",
       "genre" : "Pop",
       "year" : 1975,
       "artist" : "Queen",
       "songwriter" : [
           "Queen",
           "David Bowie",
       ]
   }, {
       "title" : "Happy",
       "genre" : "Pop",
       "year" : 2013,
       "artist" : "Pharrell Williams",
       "songwriter" : [
           "Pharrell Williams",
           "Robin Thicke",
       ],
   }, {
       "title" : "Rolling in the Deep",
       "genre" : "Pop",
       "year" : 2010,
       "artist" : "Adele",
       "songwriter" : [
           "Adele Adkins",
           "Paul Epworth",
       ],
   }, {
       "title" : "Blank Space",
       "genre" : "Pop",
       "year" : 2014,
       "artist" : "Taylor Swift",
       "songwriter" : [
           "Taylor Swift",
           "Max Martin",
       ],
   }
]
 
print(songs[0]['title'] + ' by ' + songs[0]['artist'] + ' is written by ' + songs[0]['songwriter'][0] + ' and ' + songs[0]['songwriter'][1])

print(songs[0])