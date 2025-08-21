require("@nomicfoundation/hardhat-toolbox");
require('dotenv').config(); // This line loads your .env file

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.24",
  networks: {
    ganache: {
      url: "http://127.0.0.1:8545",
      // This line tells Hardhat to use the account from your .env file
      // accounts: [ process.env.GANACHE_PRIVATE_KEY ]
    },
  },
};