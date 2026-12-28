// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetFindingsCommand, GetFindingsCommandInput, GetFindingsCommandOutput } from "../commands/GetFindingsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindings: (
  config: SecurityHubPaginationConfiguration,
  input: GetFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingsCommandOutput, NonNullable<GetFindingsCommandOutput["Findings"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  GetFindingsCommandInput,
  GetFindingsCommandOutput,
  NonNullable<GetFindingsCommandOutput["Findings"]>[number]
>(SecurityHubClient, GetFindingsCommand, "NextToken", "NextToken", "MaxResults", "Findings");
