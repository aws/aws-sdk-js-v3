// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPreviewRotationShiftsCommand,
  ListPreviewRotationShiftsCommandInput,
  ListPreviewRotationShiftsCommandOutput,
} from "../commands/ListPreviewRotationShiftsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPreviewRotationShifts: (
  config: SSMContactsPaginationConfiguration,
  input: ListPreviewRotationShiftsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPreviewRotationShiftsCommandOutput, NonNullable<ListPreviewRotationShiftsCommandOutput["RotationShifts"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListPreviewRotationShiftsCommandInput,
  ListPreviewRotationShiftsCommandOutput,
  NonNullable<ListPreviewRotationShiftsCommandOutput["RotationShifts"]>[number]
>(SSMContactsClient, ListPreviewRotationShiftsCommand, "NextToken", "NextToken", "MaxResults", "RotationShifts");
