// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCisScanConfigurationsCommand,
  ListCisScanConfigurationsCommandInput,
  ListCisScanConfigurationsCommandOutput,
} from "../commands/ListCisScanConfigurationsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCisScanConfigurations: (
  config: Inspector2PaginationConfiguration,
  input: ListCisScanConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCisScanConfigurationsCommandOutput, NonNullable<ListCisScanConfigurationsCommandOutput["scanConfigurations"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCisScanConfigurationsCommandInput,
  ListCisScanConfigurationsCommandOutput,
  NonNullable<ListCisScanConfigurationsCommandOutput["scanConfigurations"]>[number]
>(Inspector2Client, ListCisScanConfigurationsCommand, "nextToken", "nextToken", "maxResults", "scanConfigurations");
