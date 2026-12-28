// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEntityCommand,
  DescribeEntityCommandInput,
  DescribeEntityCommandOutput,
} from "../commands/DescribeEntityCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEntity: (
  config: GluePaginationConfiguration,
  input: DescribeEntityCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEntityCommandOutput, NonNullable<DescribeEntityCommandOutput["Fields"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  DescribeEntityCommandInput,
  DescribeEntityCommandOutput,
  NonNullable<DescribeEntityCommandOutput["Fields"]>[number]
>(GlueClient, DescribeEntityCommand, "NextToken", "NextToken", "", "Fields");
