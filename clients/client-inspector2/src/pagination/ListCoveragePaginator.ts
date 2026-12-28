// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoverageCommand,
  ListCoverageCommandInput,
  ListCoverageCommandOutput,
} from "../commands/ListCoverageCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoverage: (
  config: Inspector2PaginationConfiguration,
  input: ListCoverageCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoverageCommandOutput, NonNullable<ListCoverageCommandOutput["coveredResources"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCoverageCommandInput,
  ListCoverageCommandOutput,
  NonNullable<ListCoverageCommandOutput["coveredResources"]>[number]
>(Inspector2Client, ListCoverageCommand, "nextToken", "nextToken", "maxResults", "coveredResources");
