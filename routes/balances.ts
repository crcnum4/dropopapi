import { Connection, LAMPORTS_PER_SOL, PublicKey, RpcResponseAndContext, TokenAmount } from "@solana/web3.js";
import { Router, Request, Response } from "express";
import { getConnection } from "../utils/connection";
import { ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress, TOKEN_PROGRAM_ID } from "@solana/spl-token2"
import { getStakeConfig } from "../utils/getStakeConfig";
import { getUserVault } from "../utils/getUserVault";
import { calculateEarnings } from "../utils/calculateEarnings";
import { Staker } from "../models";


const router = Router();

type BalanceRequest = {
  urlIdentifier: String,
  wallet: String
}

type EarningsRequest = {
  wallet: string;
}

router.get("/test", async (_req: Request, res: Response) => {
  res.send("I'm dead")
})

router.get("/:urlIdentifier/tokens", async (req: Request<{urlIdentifier:string}>, res: Response) => {
  return res.json({urlIdentifier: req.params.urlIdentifier});
})

router.get("/:urlIdentifier/tokens/:wallet", async (req: Request<BalanceRequest>, res: Response) => {
  const connection = getConnection();
  console.log(req.params.wallet);
  const wallet = new PublicKey(req.params.wallet);
  const solBalance = await connection.getBalance(wallet);
  const staker = await Staker.findOne({urlIdentifier: req.params.urlIdentifier});
  if (!staker) {
    return res.status(404).json({solBalance, tokenBalance: 0, tokenBalanceUi: 0, tokenSymbol: "NA"})
  }
  
  const tokenKey = staker.payoutMint
  
  const tokenAccount = await getAssociatedTokenAddress(
    new PublicKey(tokenKey),
    wallet,
    false,
    TOKEN_PROGRAM_ID,
    ASSOCIATED_TOKEN_PROGRAM_ID
  );

  let tokenBalance: RpcResponseAndContext<TokenAmount> | null = null;

  try {
    tokenBalance = await connection.getTokenAccountBalance(tokenAccount);
  } catch (error: unknown) {
    console.log("no token acocunt");
  }

  

  res.json({
    solBalance: solBalance / LAMPORTS_PER_SOL, 
    tokenBalance: tokenBalance ? tokenBalance.value : 0, 
    tokenBalanceUi: tokenBalance ? tokenBalance.value.uiAmount : 0,
    tokenSymbol: staker.tokenSymbol,
  });
})

router.get("/:urlIdentifier/earnings/:wallet", async (req: Request<BalanceRequest>, res: Response) => {
  const connection = getConnection();
  const wallet = new PublicKey(req.params.wallet);
  const staker = await Staker.findOne({urlIdentifier: req.params.urlIdentifier});
  if (!staker) {
    return res.json({estimatedEarnings: 0, nftCount: 0});
  }
  console.log('earnings');
  const configKey = new PublicKey(staker.configKey);

  const userVault = await getUserVault(connection, wallet, configKey);

  const earnings = await calculateEarnings(connection, wallet, configKey);

  res.json({
    estimatedEarnings: earnings / 1000000, 
    nftCount: userVault ? userVault.vault.length : 0,
    tokenSymbol: staker.tokenSymbol
  })
})

export default router;