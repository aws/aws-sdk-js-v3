// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIntegrationsCommand,
  DescribeIntegrationsCommandInput,
  DescribeIntegrationsCommandOutput,
} from "../commands/DescribeIntegrationsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIntegrations: (
  config: RDSPaginationConfiguration,
  input: DescribeIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIntegrationsCommandOutput, NonNullable<DescribeIntegrationsCommandOutput["Integrations"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeIntegrationsCommandInput,
  DescribeIntegrationsCommandOutput,
  NonNullable<DescribeIntegrationsCommandOutput["Integrations"]>[number]
>(RDSClient, DescribeIntegrationsCommand, "Marker", "Marker", "MaxRecords", "Integrations");
