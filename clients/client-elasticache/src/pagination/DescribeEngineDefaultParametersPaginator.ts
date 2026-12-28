// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEngineDefaultParametersCommand,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
} from "../commands/DescribeEngineDefaultParametersCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEngineDefaultParameters: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeEngineDefaultParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEngineDefaultParametersCommandOutput, NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
  NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]
>(ElastiCacheClient, DescribeEngineDefaultParametersCommand, "Marker", "EngineDefaults.Marker", "MaxRecords", "EngineDefaults.Parameters");
