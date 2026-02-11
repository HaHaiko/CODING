// SPDX-License-Identifier: MIT
pragma solidity 0.8.26; // stating our version

contract SimpleStorage {
    // Basic types: boolean, uint, int, address, bytes, strings

    uint256 myfavoriteNumber; // myfavoriteNumber value is 0 if there is no value given
    uint256[] listOfFavoriteNumbers;
    struct Person{
        uint256 favoriteNumber;
        string name;
    }

    // Person[3] = static array
    Person[] public listOfPeople; // dynamic array


    mapping(string => uint256) public nameToFavoriteNumber; //search string 

    function store(uint256 _myfavoriteNumber) public virtual { // virtual = enables the function to be overriden in another contract
        myfavoriteNumber = _myfavoriteNumber;
    }

    //blue buttons = doesn't do transaction/change anything
    //orange buttons = does transactions/change something.
    //view = disallow updating state, pure= disallow updating state and reading state or storage
    function retrieve() public view returns(uint256){
        return myfavoriteNumber;
    }
    //calldata = temp var can't be mod
    // memory = temp var can be mod
    // storage = perm var can be mod
    function addPerson(string memory _name, uint256 _favoriteNumber) public{
        listOfPeople.push(Person(_favoriteNumber, _name)); //tells the name and fav number 
        nameToFavoriteNumber[_name] = _favoriteNumber; // search name, tell number
    }
}

contract SimpleStorage2{}
contract SimpleStorage3{}
contract SimpleStorage4{}


