def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] < arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
        print(arr)
    return arr
    
grades = [90, 85, 100, 88, 91, 78, 97, 80, 93, 98]
# add code below to call bubble_sort
sorted_grades = bubble_sort(grades)
print(sorted_grades)