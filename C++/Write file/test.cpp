#include <iostream>
#include <fstream>
using namespace std;

int main() {
  // Create and open a text file
  ofstream MyFile("biji.txt");

  // Write to the file
  MyFile << "Davenise kecanduan halu ama AI!";

  // Close the file
  MyFile.close();
}

