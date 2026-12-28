// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventTypesCommand,
  DescribeEventTypesCommandInput,
  DescribeEventTypesCommandOutput,
} from "../commands/DescribeEventTypesCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventTypes: (
  config: HealthPaginationConfiguration,
  input: DescribeEventTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventTypesCommandOutput, NonNullable<DescribeEventTypesCommandOutput["eventTypes"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeEventTypesCommandInput,
  DescribeEventTypesCommandOutput,
  NonNullable<DescribeEventTypesCommandOutput["eventTypes"]>[number]
>(HealthClient, DescribeEventTypesCommand, "nextToken", "nextToken", "maxResults", "eventTypes");
