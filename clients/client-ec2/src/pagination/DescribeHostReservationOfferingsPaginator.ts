// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeHostReservationOfferingsCommand,
  DescribeHostReservationOfferingsCommandInput,
  DescribeHostReservationOfferingsCommandOutput,
} from "../commands/DescribeHostReservationOfferingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeHostReservationOfferings: (
  config: EC2PaginationConfiguration,
  input: DescribeHostReservationOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeHostReservationOfferingsCommandOutput, NonNullable<DescribeHostReservationOfferingsCommandOutput["OfferingSet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeHostReservationOfferingsCommandInput,
  DescribeHostReservationOfferingsCommandOutput,
  NonNullable<DescribeHostReservationOfferingsCommandOutput["OfferingSet"]>[number]
>(EC2Client, DescribeHostReservationOfferingsCommand, "NextToken", "NextToken", "MaxResults", "OfferingSet");
