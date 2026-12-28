// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEngineDefaultParametersCommand,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
} from "../commands/DescribeEngineDefaultParametersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEngineDefaultParameters: (
  config: RDSPaginationConfiguration,
  input: DescribeEngineDefaultParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEngineDefaultParametersCommandOutput, NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeEngineDefaultParametersCommandInput,
  DescribeEngineDefaultParametersCommandOutput,
  NonNullable<NonNullable<DescribeEngineDefaultParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]
>(RDSClient, DescribeEngineDefaultParametersCommand, "Marker", "EngineDefaults.Marker", "MaxRecords", "EngineDefaults.Parameters");
