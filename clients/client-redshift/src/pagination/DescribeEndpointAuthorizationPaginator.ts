// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEndpointAuthorizationCommand,
  DescribeEndpointAuthorizationCommandInput,
  DescribeEndpointAuthorizationCommandOutput,
} from "../commands/DescribeEndpointAuthorizationCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEndpointAuthorization: (
  config: RedshiftPaginationConfiguration,
  input: DescribeEndpointAuthorizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEndpointAuthorizationCommandOutput, NonNullable<DescribeEndpointAuthorizationCommandOutput["EndpointAuthorizationList"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeEndpointAuthorizationCommandInput,
  DescribeEndpointAuthorizationCommandOutput,
  NonNullable<DescribeEndpointAuthorizationCommandOutput["EndpointAuthorizationList"]>[number]
>(RedshiftClient, DescribeEndpointAuthorizationCommand, "Marker", "Marker", "MaxRecords", "EndpointAuthorizationList");
