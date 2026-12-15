// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type DescribeImageScanFindingsCommandInput,
  type DescribeImageScanFindingsCommandOutput,
  DescribeImageScanFindingsCommand,
} from "../commands/DescribeImageScanFindingsCommand";
import type { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICServiceException } from "../models/ECRPUBLICServiceException";

const checkState = async (client: ECRPUBLICClient, input: DescribeImageScanFindingsCommandInput): Promise<WaiterResult<DescribeImageScanFindingsCommandOutput | ECRPUBLICServiceException>> => {
  let reason;
  try {
    let result: DescribeImageScanFindingsCommandOutput & any = await client.send(new DescribeImageScanFindingsCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "COMPLETE") {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "ACTIVE") {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "FAILED") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "UNSUPPORTED_IMAGE") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "SCAN_ELIGIBILITY_EXPIRED") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        return result.imageScanStatus.status;
      }
      if (returnComparator() === "FINDINGS_UNAVAILABLE") {
        return { state: WaiterState.FAILURE, reason };
      }
    } catch (e) {}
  } catch (exception) {
    reason = exception;
    if (exception.name === "ScanNotFoundException") {
      return { state: WaiterState.RETRY, reason };
    }
  }
  return { state: WaiterState.RETRY, reason };
};
/**
 * Wait until an image scan is complete and findings can be accessed
 *  @deprecated Use waitUntilImageScanComplete instead. waitForImageScanComplete does not throw error in non-success cases.
 */
export const waitForImageScanComplete = async (
  params: WaiterConfiguration<ECRPUBLICClient>,
  input: DescribeImageScanFindingsCommandInput
): Promise<WaiterResult<DescribeImageScanFindingsCommandOutput | ECRPUBLICServiceException>> => {
  const serviceDefaults = { minDelay: 10, maxDelay: 120 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Wait until an image scan is complete and findings can be accessed
 *  @param params - Waiter configuration options.
 *  @param input - The input to DescribeImageScanFindingsCommand for polling.
 */
export const waitUntilImageScanComplete = async (
  params: WaiterConfiguration<ECRPUBLICClient>,
  input: DescribeImageScanFindingsCommandInput
): Promise<WaiterResult<DescribeImageScanFindingsCommandOutput>> => {
  const serviceDefaults = { minDelay: 10, maxDelay: 120 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<DescribeImageScanFindingsCommandOutput>;
};
