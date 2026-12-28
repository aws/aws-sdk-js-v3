// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLicenseEndpointsCommand,
  ListLicenseEndpointsCommandInput,
  ListLicenseEndpointsCommandOutput,
} from "../commands/ListLicenseEndpointsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLicenseEndpoints: (
  config: DeadlinePaginationConfiguration,
  input: ListLicenseEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLicenseEndpointsCommandOutput, NonNullable<ListLicenseEndpointsCommandOutput["licenseEndpoints"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListLicenseEndpointsCommandInput,
  ListLicenseEndpointsCommandOutput,
  NonNullable<ListLicenseEndpointsCommandOutput["licenseEndpoints"]>[number]
>(DeadlineClient, ListLicenseEndpointsCommand, "nextToken", "nextToken", "maxResults", "licenseEndpoints");
