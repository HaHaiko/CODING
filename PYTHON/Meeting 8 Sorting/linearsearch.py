def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return "Target no found in the list"

grades = [90, 85, 100, 88, 91, 78, 97, 80, 93, 98]
grades.sort(reverse=True) # sorting the list in descending order
print(grades)
# call the function
index = linear_search(grades, 97)
print("Target number found at index: ", index)