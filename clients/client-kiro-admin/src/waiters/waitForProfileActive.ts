// smithy-typescript generated code
import {
  type WaiterConfiguration,
  type WaiterResult,
  checkExceptions,
  createWaiter,
  WaiterState,
} from "@smithy/core/client";

import {
  type ListProfilesCommandInput,
  type ListProfilesCommandOutput,
  ListProfilesCommand,
} from "../commands/ListProfilesCommand";
import type { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminServiceException } from "../models/KiroAdminServiceException";

const checkState = async (client: KiroAdminClient, input: ListProfilesCommandInput): Promise<WaiterResult<ListProfilesCommandOutput | KiroAdminServiceException>> => {
  let reason;
  try {
    let result: ListProfilesCommandOutput & any = await client.send(new ListProfilesCommand(input));
    reason = result;
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.profiles);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.status;
        });
        return projection_3;
      }
      let allStringEq_5 = (returnComparator().length > 0);
      for (let element_4 of returnComparator()) {
        allStringEq_5 = allStringEq_5 && (element_4 == "ACTIVE")
      }
      if (allStringEq_5) {
        return { state: WaiterState.SUCCESS, reason };
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.profiles);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "CREATE_FAILED") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.profiles);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "UPDATE_FAILED") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.profiles);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "DELETING") {
          return { state: WaiterState.FAILURE, reason };
        }
      }
    } catch (e) {}
    try {
      const returnComparator = () => {
        let flat_1: any[] = [].concat(...result.profiles);
        let projection_3 = flat_1.map((element_2: any) => {
          return element_2.status;
        });
        return projection_3;
      }
      for (let anyStringEq_4 of returnComparator()) {
        if (anyStringEq_4 == "DELETE_FAILED") {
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
 * Waits until the account's Kiro profile is ACTIVE. An account has at most one Kiro profile, so the waiter checks the status of the
 * profile that ListProfiles returns. The waiter fails if the profile is CREATE_FAILED, UPDATE_FAILED, DELETING, or DELETE_FAILED. While
 * ListProfiles returns no profile, the waiter keeps polling until it times out.
 *  @deprecated Use waitUntilProfileActive instead. waitForProfileActive does not throw error in non-success cases.
 */
export const waitForProfileActive = async (
  params: WaiterConfiguration<KiroAdminClient>,
  input: ListProfilesCommandInput
): Promise<WaiterResult<ListProfilesCommandOutput | KiroAdminServiceException>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  return createWaiter({ ...serviceDefaults, ...params }, input, checkState);
};
/**
 * Waits until the account's Kiro profile is ACTIVE. An account has at most one Kiro profile, so the waiter checks the status of the
 * profile that ListProfiles returns. The waiter fails if the profile is CREATE_FAILED, UPDATE_FAILED, DELETING, or DELETE_FAILED. While
 * ListProfiles returns no profile, the waiter keeps polling until it times out.
 *  @param params - Waiter configuration options.
 *  @param input - The input to ListProfilesCommand for polling.
 */
export const waitUntilProfileActive = async (
  params: WaiterConfiguration<KiroAdminClient>,
  input: ListProfilesCommandInput
): Promise<WaiterResult<ListProfilesCommandOutput>> => {
  const serviceDefaults = { minDelay: 2, maxDelay: 120 };
  const result = await createWaiter({ ...serviceDefaults, ...params }, input, checkState);
  return checkExceptions(result) as WaiterResult<ListProfilesCommandOutput>;
};
