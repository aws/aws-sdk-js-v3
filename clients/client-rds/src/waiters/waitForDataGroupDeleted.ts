// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type DescribeDataGroupsCommandInput,
  type DescribeDataGroupsCommandOutput,
  DescribeDataGroupsCommand,
} from "../commands/DescribeDataGroupsCommand";
import type { DataGroupNotFoundFault } from "../models/errors";
import type { RDSServiceException } from "../models/RDSServiceException";
import type { RDSClient } from "../RDSClient";

const checkState = async (client: RDSClient, input: DescribeDataGroupsCommandInput): Promise<WaiterResult<DescribeDataGroupsCommandOutput | RDSServiceException>> => {
  let reason;
  try {
    let result: DescribeDataGroupsCommandOutput & any = await client.send(new DescribeDataGroupsCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        return (result.DataGroups.length == 0);
      }
      if (returnComparator() == true) {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
    if (exception.name === "DataGroupNotFoundFault") {
      return { state: WaiterState.SUCCESS, reason };
    }
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 *
 *  @deprecated Use waitUntilDataGroupDeleted instead. waitForDataGroupDeleted does not throw error in non-success cases.
 */
export const waitForDataGroupDeleted = async (
  params: WaiterConfiguration<RDSClient>,
  input: DescribeDataGroupsCommandInput
): Promise<WaiterResult<DescribeDataGroupsCommandOutput | RDSServiceException>> => {
  const serviceDefaults = { minDelay: 15, maxDelay: 1800 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 *
 *  @param params - Waiter configuration options.
 *  @param input - The input to DescribeDataGroupsCommand for polling.
 */
export const waitUntilDataGroupDeleted = async (
  params: WaiterConfiguration<RDSClient>,
  input: DescribeDataGroupsCommandInput
): Promise<WaiterResult<DescribeDataGroupsCommandOutput | DataGroupNotFoundFault>> => {
  const serviceDefaults = { minDelay: 15, maxDelay: 1800 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<DescribeDataGroupsCommandOutput | DataGroupNotFoundFault>;
};
