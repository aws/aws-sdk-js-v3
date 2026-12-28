// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBrandProfileAttributesCommand,
  ListBrandProfileAttributesCommandInput,
  ListBrandProfileAttributesCommandOutput,
} from "../commands/ListBrandProfileAttributesCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrandProfileAttributes: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListBrandProfileAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrandProfileAttributesCommandOutput, NonNullable<ListBrandProfileAttributesCommandOutput["brandProfileAttributes"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListBrandProfileAttributesCommandInput,
  ListBrandProfileAttributesCommandOutput,
  NonNullable<ListBrandProfileAttributesCommandOutput["brandProfileAttributes"]>[number]
>(EndUserMessagingClient, ListBrandProfileAttributesCommand, "nextToken", "nextToken", "maxResults", "brandProfileAttributes");
