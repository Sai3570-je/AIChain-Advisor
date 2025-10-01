// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

/// @title Privacy and Consent Management for AIChain Advisor
/// @notice Manages user consent and verification of privacy-preserving proofs (mock)
contract PrivacyContract {
    event ConsentGranted(address indexed user, bytes32 indexed userHash, string policy);
    event ConsentRevoked(address indexed user, bytes32 indexed userHash);
    event PrivacyVerified(address indexed user, bytes32 indexed proofHash, bool valid);

    mapping(address => bytes32) public userHashes; // hashed identifier (e.g., keccak256(email||salt))
    mapping(address => bool) public consent;

    /// @notice Grant consent with the user's hashed identifier and policy description
    /// @param userHash keccak256 hash of user's identifier
    /// @param policy short policy or version string for record keeping
    function grantConsent(bytes32 userHash, string calldata policy) external {
        require(userHash != bytes32(0), "hash=0");
        userHashes[msg.sender] = userHash;
        consent[msg.sender] = true;
        emit ConsentGranted(msg.sender, userHash, policy);
    }

    /// @notice Revoke previously granted consent
    function revokeConsent() external {
        require(consent[msg.sender], "no-consent");
        consent[msg.sender] = false;
        emit ConsentRevoked(msg.sender, userHashes[msg.sender]);
    }

    /// @notice Mock ZK proof verification
    /// @dev In production, connect to a verifier contract from a ZK system
    /// @param proof arbitrary bytes representing a proof
    function verifyZKProof(bytes calldata proof) external returns (bool) {
        // mock: consider proof valid if its keccak hash is even
        bytes32 h = keccak256(proof);
        bool valid = uint256(h) % 2 == 0;
        emit PrivacyVerified(msg.sender, h, valid);
        return valid;
    }
}
