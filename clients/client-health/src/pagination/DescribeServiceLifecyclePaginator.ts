// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServiceLifecycleCommand,
  DescribeServiceLifecycleCommandInput,
  DescribeServiceLifecycleCommandOutput,
} from "../commands/DescribeServiceLifecycleCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServiceLifecycle: (
  config: HealthPaginationConfiguration,
  input: DescribeServiceLifecycleCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServiceLifecycleCommandOutput, NonNullable<DescribeServiceLifecycleCommandOutput["serviceLifecycles"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeServiceLifecycleCommandInput,
  DescribeServiceLifecycleCommandOutput,
  NonNullable<DescribeServiceLifecycleCommandOutput["serviceLifecycles"]>[number]
>(HealthClient, DescribeServiceLifecycleCommand, "nextToken", "nextToken", "maxResults", "serviceLifecycles");
