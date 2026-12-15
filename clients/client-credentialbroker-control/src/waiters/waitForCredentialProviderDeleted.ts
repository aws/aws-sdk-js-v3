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
import type { ResourceNotFoundException } from "../models/errors";

const checkState = async (client: CredentialBrokerControlClient, input: GetCredentialProviderCommandInput): Promise<WaiterResult<GetCredentialProviderCommandOutput | CredentialBrokerControlServiceException>> => {
  let reason;
  try {
    let result: GetCredentialProviderCommandOutput & any = await client.send(new GetCredentialProviderCommand(input));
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
 * Poll until an async delete removes the provider.
 *  @deprecated Use waitUntilCredentialProviderDeleted instead. waitForCredentialProviderDeleted does not throw error in non-success cases.
 */
export const waitForCredentialProviderDeleted = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderCommandInput
): Promise<WaiterResult<GetCredentialProviderCommandOutput | CredentialBrokerControlServiceException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Poll until an async delete removes the provider.
 *  @param params - Waiter configuration options.
 *  @param input - The input to GetCredentialProviderCommand for polling.
 */
export const waitUntilCredentialProviderDeleted = async (
  params: WaiterConfiguration<CredentialBrokerControlClient>,
  input: GetCredentialProviderCommandInput
): Promise<WaiterResult<ResourceNotFoundException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<ResourceNotFoundException>;
};
