// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeHsmConfigurationsCommand,
  DescribeHsmConfigurationsCommandInput,
  DescribeHsmConfigurationsCommandOutput,
} from "../commands/DescribeHsmConfigurationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeHsmConfigurations: (
  config: RedshiftPaginationConfiguration,
  input: DescribeHsmConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeHsmConfigurationsCommandOutput, NonNullable<DescribeHsmConfigurationsCommandOutput["HsmConfigurations"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeHsmConfigurationsCommandInput,
  DescribeHsmConfigurationsCommandOutput,
  NonNullable<DescribeHsmConfigurationsCommandOutput["HsmConfigurations"]>[number]
>(RedshiftClient, DescribeHsmConfigurationsCommand, "Marker", "Marker", "MaxRecords", "HsmConfigurations");
