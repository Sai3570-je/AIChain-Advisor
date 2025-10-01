// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

/// @title Mock Oracle simulating Chainlink price feeds
contract MockOracle {
    mapping(string => uint256) private prices; // symbol -> price (1e8)

    constructor() {
        prices["BTC"] = 60_000e8;
        prices["ETH"] = 3_000e8;
        prices["USDC"] = 1e8;
    }

    function setPrice(string calldata symbol, uint256 price) external {
        prices[symbol] = price;
    }

    function getPrice(string memory symbol) external view returns (uint256) {
        uint256 p = prices[symbol];
        require(p > 0, "no-price");
        return p;
    }
}
