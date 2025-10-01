// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

/// @title Audit log for AI recommendations and actions
contract AuditContract {
    struct Record {
        uint256 timestamp;
        address user;
        bytes32 strategyHash;
        bytes32 txHash;
    }

    event DecisionLogged(address indexed user, bytes32 indexed strategyHash, bytes32 indexed txHash, uint256 timestamp);

    mapping(address => Record[]) private logs;

    /// @notice Log a decision
    function logDecision(address user, bytes32 strategyHash, bytes32 txHash) external {
        Record memory r = Record({
            timestamp: block.timestamp,
            user: user,
            strategyHash: strategyHash,
            txHash: txHash
        });
        logs[user].push(r);
        emit DecisionLogged(user, strategyHash, txHash, r.timestamp);
    }

    /// @notice Retrieve full audit trail for a user
    function getAuditTrail(address user) external view returns (Record[] memory) {
        return logs[user];
    }

    /// @notice Verify that a specific decision exists for a user
    function verifyDecision(address user, bytes32 strategyHash, bytes32 txHash) external view returns (bool) {
        Record[] storage arr = logs[user];
        for (uint256 i = 0; i < arr.length; i++) {
            if (arr[i].strategyHash == strategyHash && arr[i].txHash == txHash) {
                return true;
            }
        }
        return false;
    }
}
