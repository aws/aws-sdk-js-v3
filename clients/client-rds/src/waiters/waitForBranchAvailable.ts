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
import type { RDSServiceException } from "../models/RDSServiceException";
import type { RDSClient } from "../RDSClient";

const checkState = async (client: RDSClient, input: DescribeBranchesCommandInput): Promise<WaiterResult<DescribeBranchesCommandOutput | RDSServiceException>> => {
  let reason;
  try {
    let result: DescribeBranchesCommandOutput & any = await client.send(new DescribeBranchesCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.Branches);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.Status;
        });
        return projection_3;
      }
      let allStringEq_5 = (returnComparator().length > 0);
      for (let element_4 of returnComparator()) {
        allStringEq_5 = allStringEq_5 && (element_4 == "available")
      }
      if (allStringEq_5) {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.Branches);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.Status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "deleting") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.Branches);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.Status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "failed") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.Branches);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.Status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "insufficient-capacity") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.Branches);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.Status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "incompatible-network") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 *
 *  @deprecated Use waitUntilBranchAvailable instead. waitForBranchAvailable does not throw error in non-success cases.
 */
export const waitForBranchAvailable = async (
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
export const waitUntilBranchAvailable = async (
  params: WaiterConfiguration<RDSClient>,
  input: DescribeBranchesCommandInput
): Promise<WaiterResult<DescribeBranchesCommandOutput>> => {
  const serviceDefaults = { minDelay: 1, maxDelay: 60 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<DescribeBranchesCommandOutput>;
};
