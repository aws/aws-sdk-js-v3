// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOfferingsCommand,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
} from "../commands/ListOfferingsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOfferings: (
  config: DeviceFarmPaginationConfiguration,
  input: ListOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOfferingsCommandOutput, NonNullable<ListOfferingsCommandOutput["offerings"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListOfferingsCommandInput,
  ListOfferingsCommandOutput,
  NonNullable<ListOfferingsCommandOutput["offerings"]>[number]
>(DeviceFarmClient, ListOfferingsCommand, "nextToken", "nextToken", "", "offerings");
