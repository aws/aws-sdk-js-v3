// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeExportConfigurationsCommand,
  DescribeExportConfigurationsCommandInput,
  DescribeExportConfigurationsCommandOutput,
} from "../commands/DescribeExportConfigurationsCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeExportConfigurations: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeExportConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeExportConfigurationsCommandOutput, NonNullable<DescribeExportConfigurationsCommandOutput["exportsInfo"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeExportConfigurationsCommandInput,
  DescribeExportConfigurationsCommandOutput,
  NonNullable<DescribeExportConfigurationsCommandOutput["exportsInfo"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeExportConfigurationsCommand, "nextToken", "nextToken", "maxResults", "exportsInfo");
