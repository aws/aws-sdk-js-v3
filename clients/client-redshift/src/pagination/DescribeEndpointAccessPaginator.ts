// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEndpointAccessCommand,
  DescribeEndpointAccessCommandInput,
  DescribeEndpointAccessCommandOutput,
} from "../commands/DescribeEndpointAccessCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEndpointAccess: (
  config: RedshiftPaginationConfiguration,
  input: DescribeEndpointAccessCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEndpointAccessCommandOutput, NonNullable<DescribeEndpointAccessCommandOutput["EndpointAccessList"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeEndpointAccessCommandInput,
  DescribeEndpointAccessCommandOutput,
  NonNullable<DescribeEndpointAccessCommandOutput["EndpointAccessList"]>[number]
>(RedshiftClient, DescribeEndpointAccessCommand, "Marker", "Marker", "MaxRecords", "EndpointAccessList");
