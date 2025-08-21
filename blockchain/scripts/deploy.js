// Import the Hardhat Runtime Environment
import pkg from 'hardhat';
const { ethers } = pkg;

async function main() {
  // 1. Get the contract factories
  const Diagnostic = await ethers.getContractFactory("Diagnostic");

  const [deployer] = await ethers.getSigners();
    
    console.log("Deploying with account:", deployer.address);
    
    // Check balance before deployment
    const balance = await deployer.provider.getBalance(deployer.address);
    console.log("Account balance:", ethers.formatEther(balance), "ETH");
    
    if (balance < ethers.parseEther("0.1")) {
        throw new Error("Insufficient balance for deployment");
    }

  // 2. Deploy each contract
  const diagnostic = await Diagnostic.deploy();

  // The 'waitForDeployment' function waits for the transaction to be mined
  await diagnostic.waitForDeployment();

  // 3. Log the addresses to the console
  // These are the addresses you will copy into your .env file or directly into your controller files.
  console.log("----------------------------------------");
  console.log("✅ Contracts deployed successfully!");
  console.log(`Diagnostic contract deployed to: ${diagnostic.target}`);
  console.log("----------------------------------------");
}

export default main;

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});