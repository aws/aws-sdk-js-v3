// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOfferingsCommand,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
} from "../commands/ListOfferingsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOfferings: (
  config: MediaLivePaginationConfiguration,
  input: ListOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOfferingsCommandOutput, NonNullable<ListOfferingsCommandOutput["Offerings"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
  NonNullable<ListOfferingsCommandOutput["Offerings"]>[number]
>(MediaLiveClient, ListOfferingsCommand, "NextToken", "NextToken", "MaxResults", "Offerings");
