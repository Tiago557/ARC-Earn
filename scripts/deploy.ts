import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { network } from "hardhat";

async function main() {
  const connection = await network.create();
  const publicClient = await connection.viem.getPublicClient();
  const [deployer] = await connection.viem.getWalletClients();

  const configuredUsdc = process.env.NEXT_PUBLIC_USDC as `0x${string}` | undefined;
  let usdcAddress = configuredUsdc;

  if (!usdcAddress || usdcAddress === "0x0000000000000000000000000000000000000000") {
    const mockUsdc = await connection.viem.deployContract("MockUSDC");
    usdcAddress = mockUsdc.address;
  }

  const arcEarn = await connection.viem.deployContract("ArcEarn", [usdcAddress]);

  const deployment = {
    network: connection.networkName,
    deployer: deployer.account.address,
    ArcEarn: arcEarn.address,
    USDC: usdcAddress,
    chainId: await publicClient.getChainId(),
  };

  const outputPath = resolve("deploy", `${connection.networkName}.json`);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify(deployment, null, 2)}\n`);

  const envPath = resolve(".env.local");
  const envValues = readEnvFile(envPath);
  envValues.set("NEXT_PUBLIC_CHAIN_ID", String(deployment.chainId));
  envValues.set("NEXT_PUBLIC_RPC_URL", process.env.NEXT_PUBLIC_RPC_URL ?? "");
  envValues.set("NEXT_PUBLIC_BOUNTY_CONTRACT", deployment.ArcEarn);
  envValues.set("NEXT_PUBLIC_USDC", deployment.USDC);
  envValues.set("NEXT_PUBLIC_IPFS_GATEWAY", process.env.NEXT_PUBLIC_IPFS_GATEWAY ?? "https://ipfs.io/ipfs/");
  writeFileSync(envPath, `${formatEnvFile(envValues)}\n`);

  console.log(JSON.stringify(deployment, null, 2));
}

function readEnvFile(path: string) {
  const envValues = new Map<string, string>();
  if (!existsSync(path)) return envValues;

  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    if (!line || line.trimStart().startsWith("#")) continue;
    const separatorIndex = line.indexOf("=");
    if (separatorIndex === -1) continue;
    envValues.set(line.slice(0, separatorIndex), line.slice(separatorIndex + 1));
  }

  return envValues;
}

function formatEnvFile(envValues: Map<string, string>) {
  return Array.from(envValues, ([key, value]) => `${key}=${value}`).join("\n");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
