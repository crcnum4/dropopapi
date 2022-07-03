import { Connection } from "@solana/web3.js";

export const getConnection = (): Connection => {
  return new Connection(
    process.env.NETWORK_CLUSTER === "mainnet" 
      ? 'https://empty-misty-firefly.solana-mainnet.quiknode.pro/6d7f6bacb644285615b4a0a26ebf763d8000c1fe/'  
      : 'https://api.devnet.solana.com',
  )
}