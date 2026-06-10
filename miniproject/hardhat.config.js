require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.18",
  networks: {
    hardhat: {
      chainId: 1337,  // Local development chain ID
    },
    localhost: {
      url: "http://127.0.0.1:8545",  // Ensure you're connecting to your local Hardhat node
      chainId: 1337,
    },
    // Add testnet or mainnet configuration here if needed
    // e.g., for Rinkeby or Ethereum mainnet
  },
  paths: {
    artifacts: "./client/src/artifacts",  // Path for storing artifacts
  },
};



// require("@nomicfoundation/hardhat-toolbox");
// module.exports = {
//   solidity: "0.8.9",
//   networks: {
//     hardhat: {
//       chainId: 1337,
//     },
//   },
//   paths: {
//     artifacts: "./client/src/artifacts",
//   },
// };
/*module.exports = {
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    }
  },
  solidity: "0.8.18",
}; */