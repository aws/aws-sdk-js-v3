// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCustomDomainAssociationsCommand,
  DescribeCustomDomainAssociationsCommandInput,
  DescribeCustomDomainAssociationsCommandOutput,
} from "../commands/DescribeCustomDomainAssociationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCustomDomainAssociations: (
  config: RedshiftPaginationConfiguration,
  input: DescribeCustomDomainAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCustomDomainAssociationsCommandOutput, NonNullable<DescribeCustomDomainAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeCustomDomainAssociationsCommandInput,
  DescribeCustomDomainAssociationsCommandOutput,
  NonNullable<DescribeCustomDomainAssociationsCommandOutput["Associations"]>[number]
>(RedshiftClient, DescribeCustomDomainAssociationsCommand, "Marker", "Marker", "MaxRecords", "Associations");
