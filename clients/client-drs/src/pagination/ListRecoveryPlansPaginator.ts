// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryPlansCommand,
  ListRecoveryPlansCommandInput,
  ListRecoveryPlansCommandOutput,
} from "../commands/ListRecoveryPlansCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPlans: (
  config: DrsPaginationConfiguration,
  input: ListRecoveryPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPlansCommandOutput, NonNullable<ListRecoveryPlansCommandOutput["recoveryPlans"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListRecoveryPlansCommandInput,
  ListRecoveryPlansCommandOutput,
  NonNullable<ListRecoveryPlansCommandOutput["recoveryPlans"]>[number]
>(DrsClient, ListRecoveryPlansCommand, "nextToken", "nextToken", "maxResults", "recoveryPlans");
