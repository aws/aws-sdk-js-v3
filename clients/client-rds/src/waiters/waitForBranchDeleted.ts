// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type DescribeBranchesCommandInput,
  type DescribeBranchesCommandOutput,
  DescribeBranchesCommand,
} from "../commands/DescribeBranchesCommand";
import type { BranchNotFoundFault } from "../models/errors";
import type { RDSServiceException } from "../models/RDSServiceException";
import type { RDSClient } from "../RDSClient";

const checkState = async (client: RDSClient, input: DescribeBranchesCommandInput): Promise<WaiterResult<DescribeBranchesCommandOutput | RDSServiceException>> => {
  let reason;
  try {
    let result: DescribeBranchesCommandOutput & any = await client.send(new DescribeBranchesCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        return (result.Branches.length == 0);
      }
      if (returnComparator() == true) {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
    if (exception.name === "BranchNotFoundFault") {
      return { state: WaiterState.SUCCESS, reason };
    }
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 *
 *  @deprecated Use waitUntilBranchDeleted instead. waitForBranchDeleted does not throw error in non-success cases.
 */
export const waitForBranchDeleted = async (
  params: WaiterConfiguration<RDSClient>,
  input: DescribeBranchesCommandInput
): Promise<WaiterResult<DescribeBranchesCommandOutput | RDSServiceException>> => {
  const serviceDefaults = { minDelay: 1, maxDelay: 60 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 *
 *  @param params - Waiter configuration options.
 *  @param input - The input to DescribeBranchesCommand for polling.
 */
export const waitUntilBranchDeleted = async (
  params: WaiterConfiguration<RDSClient>,
  input: DescribeBranchesCommandInput
): Promise<WaiterResult<DescribeBranchesCommandOutput | BranchNotFoundFault>> => {
  const serviceDefaults = { minDelay: 1, maxDelay: 60 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<DescribeBranchesCommandOutput | BranchNotFoundFault>;
};
