import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
      variables: {
        packageId: "0x0",
        mintAddresses: "0x0",
      },
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      variables: {
        packageId: "0xc8db9d9d78fcd8160bc62890231d3fe7c2458ae4f64f8a26b1ef6c8d363d7433",
        mintAddresses: "0xf26aa1998c802d383de323571007ffc0cee0d1e898a4ebb847aaabef7b9f9eea"
      },
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      variables: {
        packageId: "0x0",
        mintAddresses: "0x0",
      },
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };
