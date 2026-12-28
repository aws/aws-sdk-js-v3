// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomDataIdentifiersCommand,
  ListCustomDataIdentifiersCommandInput,
  ListCustomDataIdentifiersCommandOutput,
} from "../commands/ListCustomDataIdentifiersCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomDataIdentifiers: (
  config: Macie2PaginationConfiguration,
  input: ListCustomDataIdentifiersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomDataIdentifiersCommandOutput, NonNullable<ListCustomDataIdentifiersCommandOutput["items"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListCustomDataIdentifiersCommandInput,
  ListCustomDataIdentifiersCommandOutput,
  NonNullable<ListCustomDataIdentifiersCommandOutput["items"]>[number]
>(Macie2Client, ListCustomDataIdentifiersCommand, "nextToken", "nextToken", "maxResults", "items");
