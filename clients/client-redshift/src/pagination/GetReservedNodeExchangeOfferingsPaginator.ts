// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetReservedNodeExchangeOfferingsCommand,
  GetReservedNodeExchangeOfferingsCommandInput,
  GetReservedNodeExchangeOfferingsCommandOutput,
} from "../commands/GetReservedNodeExchangeOfferingsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetReservedNodeExchangeOfferings: (
  config: RedshiftPaginationConfiguration,
  input: GetReservedNodeExchangeOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetReservedNodeExchangeOfferingsCommandOutput, NonNullable<GetReservedNodeExchangeOfferingsCommandOutput["ReservedNodeOfferings"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  GetReservedNodeExchangeOfferingsCommandInput,
  GetReservedNodeExchangeOfferingsCommandOutput,
  NonNullable<GetReservedNodeExchangeOfferingsCommandOutput["ReservedNodeOfferings"]>[number]
>(RedshiftClient, GetReservedNodeExchangeOfferingsCommand, "Marker", "Marker", "MaxRecords", "ReservedNodeOfferings");
