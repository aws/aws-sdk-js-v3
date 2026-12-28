// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedDataIdentifiersCommand,
  ListManagedDataIdentifiersCommandInput,
  ListManagedDataIdentifiersCommandOutput,
} from "../commands/ListManagedDataIdentifiersCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedDataIdentifiers: (
  config: Macie2PaginationConfiguration,
  input: ListManagedDataIdentifiersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedDataIdentifiersCommandOutput, NonNullable<ListManagedDataIdentifiersCommandOutput["items"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListManagedDataIdentifiersCommandInput,
  ListManagedDataIdentifiersCommandOutput,
  NonNullable<ListManagedDataIdentifiersCommandOutput["items"]>[number]
>(Macie2Client, ListManagedDataIdentifiersCommand, "nextToken", "nextToken", "", "items");
