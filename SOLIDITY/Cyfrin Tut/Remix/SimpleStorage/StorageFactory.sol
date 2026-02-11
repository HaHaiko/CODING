// SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;

import {SimpleStorage} from "./SimpleStorage.sol"; //Imports a spesific contract in a file with multiple contracts

contract StorageFactory{

    SimpleStorage[] public listOfSimpleStorageContract;


    function createSimpleStorage() public {
        SimpleStorage newSimpleStorageContract = new SimpleStorage(); //new = deploy a contract
        listOfSimpleStorageContract.push(newSimpleStorageContract);
    }

    function sfStore(uint256 _simpleStorageIndex, uint256 _newSimpleStorageNumber) public {
        // Address
        // ABI = Application Binary Interface
        listOfSimpleStorageContract[_simpleStorageIndex].store(_newSimpleStorageNumber);
    }

    function sfGet(uint256 _simpleStorageIndex) public view returns(uint256){
        SimpleStorage mySimpleStorage = listOfSimpleStorageContract[_simpleStorageIndex];
        return mySimpleStorage.retrieve();
    }
}