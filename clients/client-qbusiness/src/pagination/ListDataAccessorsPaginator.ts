// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataAccessorsCommand,
  ListDataAccessorsCommandInput,
  ListDataAccessorsCommandOutput,
} from "../commands/ListDataAccessorsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataAccessors: (
  config: QBusinessPaginationConfiguration,
  input: ListDataAccessorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataAccessorsCommandOutput, NonNullable<ListDataAccessorsCommandOutput["dataAccessors"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListDataAccessorsCommandInput,
  ListDataAccessorsCommandOutput,
  NonNullable<ListDataAccessorsCommandOutput["dataAccessors"]>[number]
>(QBusinessClient, ListDataAccessorsCommand, "nextToken", "nextToken", "maxResults", "dataAccessors");
