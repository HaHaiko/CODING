#sys, sys.argv, sys.exit, slices, packages
#PyPI, pip install,

import sys

if len(sys.argv) < 2:
    sys.exit("Too few arguments")
for arg in sys.argv[1:-1]:
    print("Hello, my name is", arg)
