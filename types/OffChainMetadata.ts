import { PublicKey } from "@solana/web3.js"

type OffChainMetadata = {
    mint: PublicKey,
    description: string,
    external_url: string,
    id: number,
    image:  string,
    name:  string,
    properties: OffChainMetadataProperties,
    // TODO Attributes
    resale_fee: string,
    symbol: string

}

type OffChainMetadataProperties = {
    category: string, 
    creators: PublicKey[], 
    files: OffChainMetadataFiles[]
}


type OffChainMetadataFiles = {
    type: string,
    uri: string
}

export default OffChainMetadata;