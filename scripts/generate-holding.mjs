import fs from "node:fs";
import { Wallet } from "ethers";

const API_KEY = process.env.MAKE_FUN_API_KEY;
const PRIVATE_KEY = process.env.WALLET_PRIVATE_KEY;
const BOUNTY_SLUG = process.env.BOUNTY_SLUG || "ai-judge-rich-01";
const API_BASE = process.env.MAKE_FUN_API_URL || "https://make.fun/api";

if (!API_KEY || !PRIVATE_KEY) {
  console.error("Error: Set MAKE_FUN_API_KEY dan WALLET_PRIVATE_KEY di environment variable.");
  process.exit(1);
}

async function generateHoldingJson() {
  const wallet = new Wallet(PRIVATE_KEY);
  const res = await fetch(`${API_BASE}/holding-message?address=${wallet.address}&bounty=${BOUNTY_SLUG}`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "X-API-Key": API_KEY,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Gagal fetch holding-message (${res.status}): ${await res.text()}`);
  }

  const payload = await res.json();
  const typedData = payload.typedData || payload;
  const typesWithoutDomain = { ...typedData.types };
  delete typesWithoutDomain.EIP712Domain;

  const signature = await wallet.signTypedData(
    typedData.domain,
    typesWithoutDomain,
    typedData.message
  );

  const holdingOutput = {
    address: wallet.address,
    handle: "@abrar-albuq",
    bounty: BOUNTY_SLUG,
    signatureType: "EIP-712",
    typedData: {
      domain: typedData.domain,
      types: typedData.types,
      primaryType: typedData.primaryType || Object.keys(typesWithoutDomain)[0],
      message: typedData.message,
    },
    signature,
    signedAt: new Date().toISOString(),
  };

  fs.writeFileSync("HOLDING.json", JSON.stringify(holdingOutput, null, 2), "utf-8");
  console.log(`HOLDING.json berhasil dibuat untuk ${wallet.address}`);
}

generateHoldingJson().catch((err) => {
  console.error(err);
  process.exit(1);
});