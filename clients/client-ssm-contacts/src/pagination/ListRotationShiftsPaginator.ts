// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRotationShiftsCommand,
  ListRotationShiftsCommandInput,
  ListRotationShiftsCommandOutput,
} from "../commands/ListRotationShiftsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRotationShifts: (
  config: SSMContactsPaginationConfiguration,
  input: ListRotationShiftsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRotationShiftsCommandOutput, NonNullable<ListRotationShiftsCommandOutput["RotationShifts"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListRotationShiftsCommandInput,
  ListRotationShiftsCommandOutput,
  NonNullable<ListRotationShiftsCommandOutput["RotationShifts"]>[number]
>(SSMContactsClient, ListRotationShiftsCommand, "NextToken", "NextToken", "MaxResults", "RotationShifts");
