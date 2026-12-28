// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchVulnerabilitiesCommand,
  SearchVulnerabilitiesCommandInput,
  SearchVulnerabilitiesCommandOutput,
} from "../commands/SearchVulnerabilitiesCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchVulnerabilities: (
  config: Inspector2PaginationConfiguration,
  input: SearchVulnerabilitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchVulnerabilitiesCommandOutput, NonNullable<SearchVulnerabilitiesCommandOutput["vulnerabilities"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  SearchVulnerabilitiesCommandInput,
  SearchVulnerabilitiesCommandOutput,
  NonNullable<SearchVulnerabilitiesCommandOutput["vulnerabilities"]>[number]
>(Inspector2Client, SearchVulnerabilitiesCommand, "nextToken", "nextToken", "", "vulnerabilities");
