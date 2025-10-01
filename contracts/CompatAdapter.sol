// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import { AdvisorContract } from "./AdvisorContract.sol";
import { AuditContract } from "./AuditContract.sol";

/// @title Compatibility Adapter for Frontend ABI
/// @notice Bridges frontend expected ABI to Advisor/Audit contracts
contract CompatAdapter {
    struct AllocationIn {
        string name; // treated as symbol
        uint256 bps; // basis points scaled by 1e4 from UI (e.g., 30% -> 3000)
    }

    struct AuditView {
        bytes32 strategyHash;
        uint256 timestamp;
        bytes32 transactionHash;
        uint8 status; // 0=Pending, 1=Verified (mock)
    }

    AdvisorContract public immutable advisor;
    AuditContract public immutable audit;

    constructor(AdvisorContract _advisor, AuditContract _audit) {
        advisor = _advisor;
        audit = _audit;
    }

    /// @notice Execute strategy using the frontend ABI and forward to AdvisorContract
    /// @param strategyId Arbitrary string id; hashed to bytes32 for Advisor
    /// @param allocations name+bps array; name used as symbol; bps converted to mock amounts
    /// @return txHash Mock hash returned for compatibility; audit trail contains the on-chain tx hash used by Advisor
    function executeStrategy(string calldata strategyId, AllocationIn[] calldata allocations) external returns (bytes32 txHash) {
        require(allocations.length > 0, "alloc=0");
        bytes32 strategyHash = keccak256(bytes(strategyId));

        string[] memory symbols = new string[](allocations.length);
        uint256[] memory amounts = new uint256[](allocations.length);

        for (uint256 i = 0; i < allocations.length; i++) {
            symbols[i] = allocations[i].name;
            // Map bps (0..10000) to 1e18 mock units: bps * 1e14
            // e.g., 3000 bps -> 3_000 * 1e14 = 3e17 (30% weight)
            amounts[i] = allocations[i].bps * 1e14;
            require(amounts[i] > 0, "amt=0");
        }

        advisor.executeStrategy(strategyHash, symbols, amounts);
        // Return a compatibility hash; actual audit tx hash is stored in AuditContract
        txHash = keccak256(abi.encodePacked("compat", msg.sender, block.timestamp, strategyHash));
        return txHash;
    }

    /// @notice Fetch audit trail for a given string strategy id for msg.sender
    function getAuditTrail(string calldata strategyId) external view returns (AuditView[] memory out) {
        bytes32 wanted = keccak256(bytes(strategyId));
        AuditContract.Record[] memory all = audit.getAuditTrail(msg.sender);
        uint256 cnt;
        for (uint256 i = 0; i < all.length; i++) if (all[i].strategyHash == wanted) cnt++;
        out = new AuditView[](cnt);
        uint256 idx;
        for (uint256 i = 0; i < all.length; i++) {
            if (all[i].strategyHash == wanted) {
                out[idx++] = AuditView({
                    strategyHash: all[i].strategyHash,
                    timestamp: all[i].timestamp,
                    transactionHash: all[i].txHash,
                    status: 1 // Verified (mock)
                });
            }
        }
    }
}
