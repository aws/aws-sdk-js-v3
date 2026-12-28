// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInboundIntegrationsCommand,
  DescribeInboundIntegrationsCommandInput,
  DescribeInboundIntegrationsCommandOutput,
} from "../commands/DescribeInboundIntegrationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInboundIntegrations: (
  config: RedshiftPaginationConfiguration,
  input: DescribeInboundIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInboundIntegrationsCommandOutput, NonNullable<DescribeInboundIntegrationsCommandOutput["InboundIntegrations"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeInboundIntegrationsCommandInput,
  DescribeInboundIntegrationsCommandOutput,
  NonNullable<DescribeInboundIntegrationsCommandOutput["InboundIntegrations"]>[number]
>(RedshiftClient, DescribeInboundIntegrationsCommand, "Marker", "Marker", "MaxRecords", "InboundIntegrations");
