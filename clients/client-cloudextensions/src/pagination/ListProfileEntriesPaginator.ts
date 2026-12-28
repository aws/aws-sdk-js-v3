// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudExtensionsClient } from "../CloudExtensionsClient";
import {
  ListProfileEntriesCommand,
  ListProfileEntriesCommandInput,
  ListProfileEntriesCommandOutput,
} from "../commands/ListProfileEntriesCommand";
import type { CloudExtensionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfileEntries: (
  config: CloudExtensionsPaginationConfiguration,
  input: ListProfileEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfileEntriesCommandOutput, NonNullable<ListProfileEntriesCommandOutput["items"]>[number]> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListProfileEntriesCommandInput,
  ListProfileEntriesCommandOutput,
  NonNullable<ListProfileEntriesCommandOutput["items"]>[number]
>(CloudExtensionsClient, ListProfileEntriesCommand, "nextToken", "nextToken", "maxResults", "items");
