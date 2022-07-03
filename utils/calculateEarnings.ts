import { Connection, PublicKey } from "@solana/web3.js";
import { getStakeConfig } from "./getStakeConfig";
import { getUserVault } from "./getUserVault";

export const calculateEarnings = async(
  connection: Connection, 
  userWallet: PublicKey,
  configKey: PublicKey,
): Promise<number> => {
  const stakeVault = await getUserVault(connection, userWallet, configKey)

  if (stakeVault === null) {
    return 0;
  }

  const unixTime = Math.floor(Date.now() / 1000);

  let rewards = 0;

  const vaultConfig = await getStakeConfig(connection, configKey);
  if (vaultConfig === null) {
    return 0;
  }
  const {payCycle, payValue} = vaultConfig;

  for (let i = 0; i < stakeVault.vault.length; i++) {
    console.log(stakeVault.vault[i].nftId.toString())
    console.log(stakeVault.vault[i].timestamp);
    let stakedTime = unixTime - stakeVault.vault[i].timestamp;
    let cycles = Math.floor(stakedTime / payCycle);
    rewards += cycles * payValue;
    console.log(`${unixTime} - ${stakeVault.vault[i].timestamp} = ${cycles} * ${payValue} = ${cycles * payValue}`)
  }
  
  return rewards;
}