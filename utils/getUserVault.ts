import { Connection, PublicKey } from "@solana/web3.js";
import { getStakeVaultKey } from "./getStakeVaultKey";
import { StakeVault } from "../types/StakeVault";

export const getUserVault = 
  async(connection: Connection, wallet: PublicKey, configKey: PublicKey): Promise<StakeVault | null> => 
{
  let vaultKey = await getStakeVaultKey(
    new PublicKey(process.env.STAKE_PROGRAM_KEY || ""),
    wallet,
    configKey,
  )

  const vaultAccountInfo = await connection.getAccountInfo(vaultKey);
  if (vaultAccountInfo === null || vaultAccountInfo.data.length === 0) {
    console.log("no stake vault yet");
    return null;
  } 

  return StakeVault.decode(vaultAccountInfo.data);

}