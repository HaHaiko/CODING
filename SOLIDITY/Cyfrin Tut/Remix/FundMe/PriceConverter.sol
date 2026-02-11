// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

//imports Aggregator interface to convert ETH > USD
import {AggregatorV3Interface} from "@chainlink/contracts/src/v0.8/shared/interfaces/AggregatorV3Interface.sol";

library PriceConverter{
    function getPrice() internal view returns (uint256){ //fetches the current price of 1 ETH in USD
        // 0x694AA1769357215DE4FAC081bf1f309aDC325306
        AggregatorV3Interface priceFeed = AggregatorV3Interface(0x694AA1769357215DE4FAC081bf1f309aDC325306);
        (, int256 price,,,) = priceFeed.latestRoundData();
        // Price of ETH in terms of USD
        return uint256(price * 1e10); //convert to uint256
    }

    function getConversionRate(uint256 ethAmount) internal view returns (uint256) { 
        uint256 ethPrice = getPrice(); //assigns the price of 1 ETH in USD into ethPrice variable
        uint256 ethAmountInUsd = (ethPrice * ethAmount) / 1e18; //divide by 1e18 because both ethPrice and ethAmount have 18 decimal places
        return ethAmountInUsd;
    }

    function getVersion() internal view returns (uint256){
        return AggregatorV3Interface(0x694AA1769357215DE4FAC081bf1f309aDC325306).version();
    }
}