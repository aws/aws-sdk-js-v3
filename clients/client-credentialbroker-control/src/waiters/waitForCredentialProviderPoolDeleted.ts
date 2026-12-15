// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type GetCredentialProviderPoolCommandInput,
  type GetCredentialProviderPoolCommandOutput,
  GetCredentialProviderPoolCommand,
} from "../commands/GetCredentialProviderPoolCommand";
import type { CredentialBrokerControlClient } from "../CredentialBrokerControlClient";
import type { CredentialBrokerControlServiceException } from "../models/CredentialBrokerControlServiceException";
import type { ResourceNotFoundException } from "../models/errors";

const checkState = async (client: CredentialBrokerControlClient, input: GetCredentialProviderPoolCommandInput): Promise<WaiterResult<GetCredentialProviderPoolCommandOutput | CredentialBrokerControlServiceException>> => {
  let reason;
  try {
    let result: GetCredentialProviderPoolCommandOutput & any = await client.send(new GetCredentialProviderPoolCommand(input));
    reason = result;
  } catch (exception) {
    reason = exception;
    if (exception.name === "ResourceNotFoundException") {
      return { state: WaiterState.SUCCESS, reason };
    }
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 * Poll until an async delete removes the pool.
 *  @deprecated Use waitUntilCredentialProviderPoolDeleted instead. waitForCredentialProviderPoolDeleted does not throw error in non-success cases.
 */
export const waitForCredentialProviderPoolDeleted = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderPoolCommandInput
): Promise<WaiterResult<GetCredentialProviderPoolCommandOutput | CredentialBrokerControlServiceException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Poll until an async delete removes the pool.
 *  @param params - Waiter configuration options.
 *  @param input - The input to GetCredentialProviderPoolCommand for polling.
 */
export const waitUntilCredentialProviderPoolDeleted = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderPoolCommandInput
): Promise<WaiterResult<ResourceNotFoundException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<ResourceNotFoundException>;
};
