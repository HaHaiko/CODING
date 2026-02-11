# while True:
#     answer = input("""Do you want to loop this argument? Type yes or no: """)
#     if answer.lower() == "yes":
#         print("Okay, let's go!")
#     else: 
#         print("Good bye...")
#         break

# score = 90
# if score >= 90:
#     print('A')
# elif score >= 80:
#     print('B')
# else:
#     print('C')

# print('A') if score >= 90 else print('B') if score >= 80 else print('C')

students_name = ['Alex','Bryan','Christ','Dave','Eva']
students_score = [100,75,80,78,99]
students_grade = []
#--------------------------------------
students_grade = ['A' if i >= 90 else #|
           'B' if i >= 70 else        #|
           'C'                        #|   Syntax one-liner untuk  code yang sebelumnya, dengan  
           for i in students_score];  #|   kombinasi for loop dan conditional
print(students_grade)                 #|
#--------------------------------------