// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRetrieversCommand,
  ListRetrieversCommandInput,
  ListRetrieversCommandOutput,
} from "../commands/ListRetrieversCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRetrievers: (
  config: QBusinessPaginationConfiguration,
  input: ListRetrieversCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRetrieversCommandOutput, NonNullable<ListRetrieversCommandOutput["retrievers"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListRetrieversCommandInput,
  ListRetrieversCommandOutput,
  NonNullable<ListRetrieversCommandOutput["retrievers"]>[number]
>(QBusinessClient, ListRetrieversCommand, "nextToken", "nextToken", "maxResults", "retrievers");
