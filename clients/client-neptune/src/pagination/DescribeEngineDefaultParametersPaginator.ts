// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEngineDefaultParametersCommand,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
} from "../commands/DescribeEngineDefaultParametersCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEngineDefaultParameters: (
  config: NeptunePaginationConfiguration,
  input: DescribeEngineDefaultParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEngineDefaultParametersCommandOutput, NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
  NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]
>(NeptuneClient, DescribeEngineDefaultParametersCommand, "Marker", "EngineDefaults.Marker", "MaxRecords", "EngineDefaults.Parameters");
