// scripts/debug-connection.js
const hre = require("hardhat");

async function main() {
    console.log("=== CONNECTION DEBUG ===");
    
    // Get network info
    const network = await hre.ethers.provider.getNetwork();
    console.log("Network:", network);
    console.log("Chain ID:", network.chainId);
    
    // Try to get block number
    try {
        const blockNumber = await hre.ethers.provider.getBlockNumber();
        console.log("Current block number:", blockNumber);
    } catch (error) {
        console.log("Failed to get block number:", error.message);
        return;
    }
    
    // Get all signers
    const signers = await hre.ethers.getSigners();
    console.log("Number of signers:", signers.length);
    
    // Check first few accounts
    for (let i = 0; i < Math.min(3, signers.length); i++) {
        const signer = signers[i];
        const address = await signer.getAddress();
        const balance = await hre.ethers.provider.getBalance(address);
        console.log(`Account ${i}: ${address} - Balance: ${hre.ethers.formatEther(balance)} ETH`);
    }
    
    // Try a simple transaction (just estimate gas)
    try {
        const [deployer] = signers;
        const gasPrice = await hre.ethers.provider.getFeeData();
        console.log("Gas price data:", gasPrice);
        
        // Try to estimate gas for a simple transfer
        const gasEstimate = await hre.ethers.provider.estimateGas({
            to: deployer.address,
            value: hre.ethers.parseEther("0.001")
        });
        console.log("Gas estimate for simple transfer:", gasEstimate.toString());
        
    } catch (error) {
        console.log("Gas estimation failed:", error.message);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Debug script failed:", error);
        process.exit(1);
    });