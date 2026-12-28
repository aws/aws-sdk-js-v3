// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudExtensionsClient } from "../CloudExtensionsClient";
import {
  ListExtensionVersionsCommand,
  ListExtensionVersionsCommandInput,
  ListExtensionVersionsCommandOutput,
} from "../commands/ListExtensionVersionsCommand";
import type { CloudExtensionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtensionVersions: (
  config: CloudExtensionsPaginationConfiguration,
  input: ListExtensionVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtensionVersionsCommandOutput, NonNullable<ListExtensionVersionsCommandOutput["items"]>[number]> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListExtensionVersionsCommandInput,
  ListExtensionVersionsCommandOutput,
  NonNullable<ListExtensionVersionsCommandOutput["items"]>[number]
>(CloudExtensionsClient, ListExtensionVersionsCommand, "nextToken", "nextToken", "maxResults", "items");
