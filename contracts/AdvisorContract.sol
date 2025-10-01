// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

interface IPriceOracle {
    function getPrice(string memory symbol) external view returns (uint256);
}

interface IAuditContract {
    function logDecision(address user, bytes32 strategyHash, bytes32 txHash) external;
}

/// @title AIChain Advisor Contract
/// @notice Stores user preferences, executes strategies, rebalances and allows withdrawals
/// @dev Uses OZ Ownable, Pausable, ReentrancyGuard and integrates a mock oracle
contract AdvisorContract is Ownable, Pausable, ReentrancyGuard {
    struct Preferences {
        uint8 risk; // 0..100
        string goals;
        uint32 timeframeDays; // investment horizon in days
        bool set;
    }

    event PreferencesUpdated(address indexed user, uint8 risk, string goals, uint32 timeframeDays);
    event StrategyExecuted(address indexed user, bytes32 indexed strategyHash, uint256 totalValue);
    event PortfolioRebalanced(address indexed user, bytes32 indexed strategyHash, uint256 newValue);

    IPriceOracle public immutable priceOracle;
    IAuditContract public immutable audit;

    mapping(address => Preferences) public preferences;
    mapping(address => uint256) public portfolioValueUsd; // mock portfolio value in USD (1e18)

    constructor(address _owner, IPriceOracle _oracle, IAuditContract _audit) Ownable(_owner) {
        require(address(_oracle) != address(0), "oracle=0");
        require(address(_audit) != address(0), "audit=0");
        priceOracle = _oracle;
        audit = _audit;
    }

    /// @notice Set user investment preferences
    /// @param risk Risk level (0-100)
    /// @param goals Free-text goals description
    /// @param timeframeDays Investment horizon in days
    function setPreferences(uint8 risk, string calldata goals, uint32 timeframeDays) external whenNotPaused {
        require(risk <= 100, "risk>100");
        require(timeframeDays > 0, "timeframe=0");
        preferences[msg.sender] = Preferences({risk: risk, goals: goals, timeframeDays: timeframeDays, set: true});
        emit PreferencesUpdated(msg.sender, risk, goals, timeframeDays);
    }

    /// @notice Execute AI-recommended strategy (mock implementation)
    /// @param strategyHash Hash of the strategy parameters/content
    /// @param amounts Symbols and notional USD amounts in 1e18 (e.g., ["BTC","ETH","USDC"]) and amounts
    function executeStrategy(bytes32 strategyHash, string[] calldata symbols, uint256[] calldata amounts)
        external
        whenNotPaused
        nonReentrant
    {
        require(preferences[msg.sender].set, "prefs-unset");
        require(symbols.length == amounts.length, "len-mismatch");
        uint256 totalUsd;
        for (uint256 i = 0; i < symbols.length; i++) {
            require(amounts[i] > 0, "amt=0");
            // mock: convert amount units by symbol price to aggregate a USD total
            uint256 price = priceOracle.getPrice(symbols[i]); // in 1e8
            // amounts are in 1e18 pretend units mapping to 1 USD per unit; multiply by price for signal
            totalUsd += (amounts[i] * price) / 1e8;
        }
        portfolioValueUsd[msg.sender] += totalUsd; // accumulate mock value
        bytes32 txHash = keccak256(abi.encode(msg.sender, block.number, strategyHash, totalUsd));
        audit.logDecision(msg.sender, strategyHash, txHash);
        emit StrategyExecuted(msg.sender, strategyHash, portfolioValueUsd[msg.sender]);
    }

    /// @notice Rebalance portfolio based on updated oracle prices (mock)
    /// @param strategyHash Strategy context
    /// @param rebalanceBps Rebalance intensity in basis points (max 10,000)
    function rebalancePortfolio(bytes32 strategyHash, uint16 rebalanceBps)
        external
        whenNotPaused
        nonReentrant
    {
        require(rebalanceBps <= 10_000, "bps>10000");
        uint256 value = portfolioValueUsd[msg.sender];
        require(value > 0, "empty");
        // mock: apply +/- 1% swing based on ETH price parity as a pseudo signal
        uint256 ethPrice = priceOracle.getPrice("ETH");
        uint256 factor = 10_000 + (ethPrice % 200) - 100; // range ~9900..10100
        uint256 newValue = (value * factor * rebalanceBps) / (10_000 * 10_000) + value * (10_000 - rebalanceBps) / 10_000;
        portfolioValueUsd[msg.sender] = newValue;
        bytes32 txHash = keccak256(abi.encodePacked("rebalance", msg.sender, block.timestamp, newValue));
        audit.logDecision(msg.sender, strategyHash, txHash);
        emit PortfolioRebalanced(msg.sender, strategyHash, newValue);
    }

    /// @notice Withdraw mock USD value back to zero
    function withdraw() external whenNotPaused nonReentrant {
        require(portfolioValueUsd[msg.sender] > 0, "zero");
        portfolioValueUsd[msg.sender] = 0;
        // tokens/ETH not moved since this is a mock accounting for unit tests
    }

    /// @notice Pause all state-changing functions
    function pause() external onlyOwner { _pause(); }

    /// @notice Unpause the contract
    function unpause() external onlyOwner { _unpause(); }
}
