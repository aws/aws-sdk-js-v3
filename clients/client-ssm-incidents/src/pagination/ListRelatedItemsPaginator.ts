// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRelatedItemsCommand,
  ListRelatedItemsCommandInput,
  ListRelatedItemsCommandOutput,
} from "../commands/ListRelatedItemsCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRelatedItems: (
  config: SSMIncidentsPaginationConfiguration,
  input: ListRelatedItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRelatedItemsCommandOutput, NonNullable<ListRelatedItemsCommandOutput["relatedItems"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  ListRelatedItemsCommandInput,
  ListRelatedItemsCommandOutput,
  NonNullable<ListRelatedItemsCommandOutput["relatedItems"]>[number]
>(SSMIncidentsClient, ListRelatedItemsCommand, "nextToken", "nextToken", "maxResults", "relatedItems");
