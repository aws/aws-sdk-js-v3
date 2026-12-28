// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDetectorsCommand,
  ListDetectorsCommandInput,
  ListDetectorsCommandOutput,
} from "../commands/ListDetectorsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDetectors: (
  config: GuardDutyPaginationConfiguration,
  input: ListDetectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDetectorsCommandOutput, NonNullable<ListDetectorsCommandOutput["DetectorIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListDetectorsCommandInput,
  ListDetectorsCommandOutput,
  NonNullable<ListDetectorsCommandOutput["DetectorIds"]>[number]
>(GuardDutyClient, ListDetectorsCommand, "NextToken", "NextToken", "MaxResults", "DetectorIds");
