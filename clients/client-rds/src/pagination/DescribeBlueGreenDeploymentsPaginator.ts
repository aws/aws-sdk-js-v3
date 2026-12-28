// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeBlueGreenDeploymentsCommand,
  DescribeBlueGreenDeploymentsCommandInput,
  DescribeBlueGreenDeploymentsCommandOutput,
} from "../commands/DescribeBlueGreenDeploymentsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBlueGreenDeployments: (
  config: RDSPaginationConfiguration,
  input: DescribeBlueGreenDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBlueGreenDeploymentsCommandOutput, NonNullable<DescribeBlueGreenDeploymentsCommandOutput["BlueGreenDeployments"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeBlueGreenDeploymentsCommandInput,
  DescribeBlueGreenDeploymentsCommandOutput,
  NonNullable<DescribeBlueGreenDeploymentsCommandOutput["BlueGreenDeployments"]>[number]
>(RDSClient, DescribeBlueGreenDeploymentsCommand, "Marker", "Marker", "MaxRecords", "BlueGreenDeployments");
