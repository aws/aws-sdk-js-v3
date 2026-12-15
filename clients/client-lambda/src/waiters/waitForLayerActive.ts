// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import { type GetLayerCommandInput, type GetLayerCommandOutput, GetLayerCommand } from "../commands/GetLayerCommand";
import type { LambdaClient } from "../LambdaClient";
import type { LambdaServiceException } from "../models/LambdaServiceException";

const checkState = async (client: LambdaClient, input: GetLayerCommandInput): Promise<WaiterResult<GetLayerCommandOutput | LambdaServiceException>> => {
  let reason;
  try {
    let result: GetLayerCommandOutput & any = await client.send(new GetLayerCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        return result.State;
      }
      if (returnComparator() === "Active") {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.State;
      }
      if (returnComparator() === "Failed") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.State;
      }
      if (returnComparator() === "Pending") {
        return { state: WaiterState.RETRY, reason };
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 * Waits for the layer's State to be Active. This waiter uses GetLayer API. This should be used after new layer creation.
 *  @deprecated Use waitUntilLayerActive instead. waitForLayerActive does not throw error in non-success cases.
 */
export const waitForLayerActive = async (
  params: WaiterConfiguration<LambdaClient>,
  input: GetLayerCommandInput
): Promise<WaiterResult<GetLayerCommandOutput | LambdaServiceException>> => {
  const serviceDefaults = { minDelay: 1, maxDelay: 300 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Waits for the layer's State to be Active. This waiter uses GetLayer API. This should be used after new layer creation.
 *  @param params - Waiter configuration options.
 *  @param input - The input to GetLayerCommand for polling.
 */
export const waitUntilLayerActive = async (
  params: WaiterConfiguration<LambdaClient>,
  input: GetLayerCommandInput
): Promise<WaiterResult<GetLayerCommandOutput>> => {
  const serviceDefaults = { minDelay: 1, maxDelay: 300 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<GetLayerCommandOutput>;
};
