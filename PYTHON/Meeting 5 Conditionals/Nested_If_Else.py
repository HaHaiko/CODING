# Input weather and time of day from the user
weather = input("How is the weather? (sunny/rainy): ").lower()
time = input("Is it morning or afternoon? (morning/afternoon): ").lower()

# Nested conditions to determine activity
if weather == "sunny":
   if time == "morning":
       activity = "go jogging"
   elif time == "afternoon":
       activity = "play in the park"
   else:
       activity = "invalid time"
if weather == "rainy":
   if time == "morning":
       activity = "read a book"
   elif time == "afternoon":
       activity = "watch a movie"
   else:
       activity = "invalid time"
else:
   activity = "invalid weather"

# Display the activity to be done
print("Jessica will ", activity)