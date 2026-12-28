// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEngineDefaultClusterParametersCommand,
  DescribeEngineDefaultClusterParametersCommandInput,
  DescribeEngineDefaultClusterParametersCommandOutput,
} from "../commands/DescribeEngineDefaultClusterParametersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEngineDefaultClusterParameters: (
  config: RDSPaginationConfiguration,
  input: DescribeEngineDefaultClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEngineDefaultClusterParametersCommandOutput, NonNullable<NonNullable<DescribeEngineDefaultClusterParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeEngineDefaultClusterParametersCommandInput,
  DescribeEngineDefaultClusterParametersCommandOutput,
  NonNullable<NonNullable<DescribeEngineDefaultClusterParametersCommandOutput["EngineDefaults"]>["Parameters"]>[number]
>(RDSClient, DescribeEngineDefaultClusterParametersCommand, "Marker", "EngineDefaults.Marker", "MaxRecords", "EngineDefaults.Parameters");
