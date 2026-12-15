// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type GetCredentialProviderCommandInput,
  type GetCredentialProviderCommandOutput,
  GetCredentialProviderCommand,
} from "../commands/GetCredentialProviderCommand";
import type { CredentialBrokerControlClient } from "../CredentialBrokerControlClient";
import type { CredentialBrokerControlServiceException } from "../models/CredentialBrokerControlServiceException";

const checkState = async (client: CredentialBrokerControlClient, input: GetCredentialProviderCommandInput): Promise<WaiterResult<GetCredentialProviderCommandOutput | CredentialBrokerControlServiceException>> => {
  let reason;
  try {
    let result: GetCredentialProviderCommandOutput & any = await client.send(new GetCredentialProviderCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        return result.status;
      }
      if (returnComparator() === "READY") {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.status;
      }
      if (returnComparator() === "FAILED") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 * Poll until an async create or update reaches a terminal lifecycle state.
 *  @deprecated Use waitUntilCredentialProviderReady instead. waitForCredentialProviderReady does not throw error in non-success cases.
 */
export const waitForCredentialProviderReady = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderCommandInput
): Promise<WaiterResult<GetCredentialProviderCommandOutput | CredentialBrokerControlServiceException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Poll until an async create or update reaches a terminal lifecycle state.
 *  @param params - Waiter configuration options.
 *  @param input - The input to GetCredentialProviderCommand for polling.
 */
export const waitUntilCredentialProviderReady = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderCommandInput
): Promise<WaiterResult<GetCredentialProviderCommandOutput>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<GetCredentialProviderCommandOutput>;
};
