// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSourceAssociationsCommand,
  ListSourceAssociationsCommandInput,
  ListSourceAssociationsCommandOutput,
} from "../commands/ListSourceAssociationsCommand";
import { RAMClient } from "../RAMClient";
import type { RAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceAssociations: (
  config: RAMPaginationConfiguration,
  input: ListSourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceAssociationsCommandOutput, NonNullable<ListSourceAssociationsCommandOutput["sourceAssociations"]>[number]> = createPaginator<
  RAMPaginationConfiguration,
  ListSourceAssociationsCommandInput,
  ListSourceAssociationsCommandOutput,
  NonNullable<ListSourceAssociationsCommandOutput["sourceAssociations"]>[number]
>(RAMClient, ListSourceAssociationsCommand, "nextToken", "nextToken", "maxResults", "sourceAssociations");
