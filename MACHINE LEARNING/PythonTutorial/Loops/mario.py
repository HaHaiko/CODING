def main():
    print_column(3)
    print_column2(3)

def print_column(height):
    for _ in range(height):
        print("#")

def print_column2(n):
    print("#\n" * n, end="")

main()
#--------------------------------------------- 
def main2():
    print_row(4)

def print_row(width):
    print("?" * width)

main2()
#-----------------------------------------------------
def main3():
    print_block(3)

def print_block(size):
    # for each row in block
    for i in range(size):
        # for each # in row
        for j in range(size):
            # print #
            print("# ", end="")
        # new row 
        print()

main3()
#----------------------------------------------
def main4():
    print_square(3)

def print_square(size):
    for i in range(size):
        print_row(size)

def print_row(width):
    print("#" * width)

main4()