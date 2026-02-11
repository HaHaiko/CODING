// SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;
//imports Aggregator interface to convert ETH > USD
import {PriceConverter} from "./PriceConverter.sol";


// constant, immutable 
// 771475 
// 751114 - constant

error NotOwner();

contract FundMe{
    using PriceConverter for uint256; //all uint256 have access to PriceConverter lib

    uint256 public constant MINIMUM_USD = 5e18;
    // 	347 - constant
    // 	2446 

    address[] public funders;

    mapping(address => uint256 amountFunded) public addressToAmountFunded;

    address public immutable i_owner;
    // 	439 gas - immutable
    // 2574 gas - non-immutable
    
    constructor() {
        i_owner = msg.sender;
    }

    function fund() public payable { //payable = allows user to send $
        require(msg.value.getConversionRate() >= MINIMUM_USD, "under minimum ETH!"); // 1e18 = 1ETH
        // if sent under 1 ETH, send error msg.
        funders.push(msg.sender);
        addressToAmountFunded[msg.sender] += msg.value;
    }

    function withdraw() public onlyOwner {
        //for loop
        for(uint256 funderIndex = 0; funderIndex < funders.length; funderIndex++){ // for(staring index, ending index, step amount)
            address funder = funders[funderIndex];
            addressToAmountFunded[funder] = 0;
        } 
        funders = new address[](0); //reset the array
        //withdraw the funds
        // transfer
        // payable msg.sender.transfer(address(this).balance) //this = the whole contract
        // send
        // bool sendSuccess = payable(msg.sender).send(address(this).balance);
        // require(sendSuccess, "Send Failed");
        // call
        (bool callSuccess, ) = payable(msg.sender).call{value: address(this).balance}("");
        require(callSuccess, "Call failed");
    }

    modifier onlyOwner() {
        // require(msg.sender == i_owner, "Sender is not owner!");
        if(msg.sender != i_owner) {revert NotOwner(); }
        _; // the underscore_ is just a placeholder for the rest of the code in the function
    }

    receive() external payable {
        fund();
    }

    fallback() external payable {
        fund();
    }
}