// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRegistriesCommand,
  DescribeRegistriesCommandInput,
  DescribeRegistriesCommandOutput,
} from "../commands/DescribeRegistriesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRegistries: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeRegistriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRegistriesCommandOutput, NonNullable<DescribeRegistriesCommandOutput["registries"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeRegistriesCommandInput,
  DescribeRegistriesCommandOutput,
  NonNullable<DescribeRegistriesCommandOutput["registries"]>[number]
>(ECRPUBLICClient, DescribeRegistriesCommand, "nextToken", "nextToken", "maxResults", "registries");
