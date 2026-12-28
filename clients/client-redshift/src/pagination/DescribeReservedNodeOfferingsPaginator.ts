// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedNodeOfferingsCommand,
  DescribeReservedNodeOfferingsCommandInput,
  DescribeReservedNodeOfferingsCommandOutput,
} from "../commands/DescribeReservedNodeOfferingsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedNodeOfferings: (
  config: RedshiftPaginationConfiguration,
  input: DescribeReservedNodeOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedNodeOfferingsCommandOutput, NonNullable<DescribeReservedNodeOfferingsCommandOutput["ReservedNodeOfferings"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeReservedNodeOfferingsCommandInput,
  DescribeReservedNodeOfferingsCommandOutput,
  NonNullable<DescribeReservedNodeOfferingsCommandOutput["ReservedNodeOfferings"]>[number]
>(RedshiftClient, DescribeReservedNodeOfferingsCommand, "Marker", "Marker", "MaxRecords", "ReservedNodeOfferings");
