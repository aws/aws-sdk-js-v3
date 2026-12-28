// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEnabledStandardsCommand,
  GetEnabledStandardsCommandInput,
  GetEnabledStandardsCommandOutput,
} from "../commands/GetEnabledStandardsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEnabledStandards: (
  config: SecurityHubPaginationConfiguration,
  input: GetEnabledStandardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEnabledStandardsCommandOutput, NonNullable<GetEnabledStandardsCommandOutput["StandardsSubscriptions"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetEnabledStandardsCommandInput,
  GetEnabledStandardsCommandOutput,
  NonNullable<GetEnabledStandardsCommandOutput["StandardsSubscriptions"]>[number]
>(SecurityHubClient, GetEnabledStandardsCommand, "NextToken", "NextToken", "MaxResults", "StandardsSubscriptions");
