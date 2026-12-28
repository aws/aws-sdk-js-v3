// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeIntegrationsCommand,
  DescribeIntegrationsCommandInput,
  DescribeIntegrationsCommandOutput,
} from "../commands/DescribeIntegrationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeIntegrations: (
  config: RedshiftPaginationConfiguration,
  input: DescribeIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeIntegrationsCommandOutput, NonNullable<DescribeIntegrationsCommandOutput["Integrations"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeIntegrationsCommandInput,
  DescribeIntegrationsCommandOutput,
  NonNullable<DescribeIntegrationsCommandOutput["Integrations"]>[number]
>(RedshiftClient, DescribeIntegrationsCommand, "Marker", "Marker", "MaxRecords", "Integrations");
