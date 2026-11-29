import { decodeEventLog, type Hex } from "viem";
import { baseSepolia } from "viem/chains";
import { publicClient } from "./chain";
import { addresses, chain } from "./config";
import { joiningGuaranteeAbi, pakkaRegistryAbi } from "./pakka";

export interface ProofStep {
  hash: Hex;
  title: string;
  proves: string;
}

/**
 * One full lifecycle run against the Base Sepolia deployment, in order (see evidence/README.md).
 * Only the hashes are written down here; everything shown about them is read live from the chain.
 */
const LIFECYCLE: Record<number, ProofStep[]> = {
  [baseSepolia.id]: [
    {
      hash: "0x31b569538acae0c171853e1cc7166af0b0433b19976693c57ccd7a295cccab7f",
      title: "A candidate records a verified offer",
      proves: "Only an email the company's mail server signed can be recorded.",
    },
    {
      hash: "0x96961d69ca49d6765217f7126006bb6cc4e1f23d31fd343481f4e40439cd4f9c",
      title: "The company's postponement email is recorded",
      proves: "Delays become part of the company's public record.",
    },
    {
      hash: "0x20f63dc8f2cda3d0a0e28b6a6d4e400c03ff3f3792c26554bbb43a83e5b99fe9",
      title: "The company proves it owns its domain",
      proves: "Only a wallet linked by a signed company email can make guaranteed offers.",
    },
    {
      hash: "0x31e1ef083975b4721925b014ca694b717c4f664c3afbcdc96ab004b5036b3def",
      title: "The company locks a joining guarantee",
      proves: "The money sits in the contract, out of the company's reach.",
    },
    {
      hash: "0x789ecbfb6e8be45d1ed2993c941ac4c739ee2126e28da76355f106d45622bed5",
      title: "The candidate accepts",
      proves: "The offer is now backed by money.",
    },
    {
      hash: "0x185f4ecd70e6277a9b5e39edaec37d926894eca2af4e05631c40346630b7faa0",
      title: "Demo time machine: joining slips by 30 days",
      proves: "Demo deployments only, so a month of delay can be shown in a minute.",
    },
    {
      hash: "0xf884a2050edcf2e91bc49c23ffb3a3695d0dbf40962f9b5e922d2cb758d9e002",
      title: "The candidate claims the stipend that streamed while waiting",
      proves: "A late joining date costs the company, automatically.",
    },
    {
      hash: "0xe1a8321bc34f967a462b371476feeb3c6a3f6a9a4dbf5def1920273e95b251dd",
      title: "The company postpones again",
      proves: "Postponing doesn't stop the stipend.",
    },
    {
      hash: "0x156c8718d4c122f46c5d8ec945aed9b9a09342a2c37501c629a61b46b61c4e9d",
      title: "The company revokes, and the candidate is paid out",
      proves: "Everything left in the guarantee goes to the candidate, and the Promise Score drops.",
    },
  ],
};

export interface CheckedStep extends ProofStep {
  ok: boolean | null; // null when the chain couldn't be reached
  block?: bigint;
  time?: number;
  events: { name: string; args: Record<string, unknown> }[];
}

export interface ContractFacts {
  registryVerifier?: string;
  escrowDemoMode?: boolean;
  escrowRegistry?: string;
  deployed: { registry: boolean; escrow: boolean; usd: boolean };
}

export const lifecycleSteps = () => LIFECYCLE[chain.id] ?? [];

const registryAddr = addresses.registry.toLowerCase();
const escrowAddr = addresses.escrow.toLowerCase();

/** Fetches each transaction's receipt and decodes the Pakka events in it. */
export async function checkLifecycle(): Promise<CheckedStep[]> {
  return Promise.all(
    lifecycleSteps().map(async (step) => {
      try {
        const receipt = await publicClient.getTransactionReceipt({ hash: step.hash });
        const block = await publicClient.getBlock({ blockNumber: receipt.blockNumber });
        const events = receipt.logs.flatMap((log) => {
          const address = log.address.toLowerCase();
          const abi = address === registryAddr ? pakkaRegistryAbi : address === escrowAddr ? joiningGuaranteeAbi : null;
          if (!abi) return [];
          try {
            const ev = decodeEventLog({ abi, data: log.data, topics: log.topics });
            return [{ name: ev.eventName, args: (ev.args ?? {}) as Record<string, unknown> }];
          } catch {
            return [];
          }
        });
        return { ...step, ok: receipt.status === "success", block: receipt.blockNumber, time: Number(block.timestamp), events };
      } catch {
        return { ...step, ok: null, events: [] };
      }
    }),
  );
}

export async function contractFacts(): Promise<ContractFacts> {
  const code = (a: `0x${string}`) =>
    publicClient
      .getCode({ address: a })
      .then((c) => !!c && c !== "0x")
      .catch(() => false);
  const [registry, escrow, usd, registryVerifier, escrowDemoMode, escrowRegistry] = await Promise.all([
    code(addresses.registry),
    code(addresses.escrow),
    code(addresses.usd),
    publicClient.readContract({ address: addresses.registry, abi: pakkaRegistryAbi, functionName: "verifier" }).catch(() => undefined),
    publicClient.readContract({ address: addresses.escrow, abi: joiningGuaranteeAbi, functionName: "demoMode" }).catch(() => undefined),
    publicClient.readContract({ address: addresses.escrow, abi: joiningGuaranteeAbi, functionName: "registry" }).catch(() => undefined),
  ]);
  return { registryVerifier, escrowDemoMode, escrowRegistry, deployed: { registry, escrow, usd } };
}
