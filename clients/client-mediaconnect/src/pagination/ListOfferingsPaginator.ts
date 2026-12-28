// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOfferingsCommand,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
} from "../commands/ListOfferingsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOfferings: (
  config: MediaConnectPaginationConfiguration,
  input: ListOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOfferingsCommandOutput, NonNullable<ListOfferingsCommandOutput["Offerings"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
  NonNullable<ListOfferingsCommandOutput["Offerings"]>[number]
>(MediaConnectClient, ListOfferingsCommand, "NextToken", "NextToken", "MaxResults", "Offerings");
