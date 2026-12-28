// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudExtensionsClient } from "../CloudExtensionsClient";
import {
  ListExtensionsCommand,
  ListExtensionsCommandInput,
  ListExtensionsCommandOutput,
} from "../commands/ListExtensionsCommand";
import type { CloudExtensionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtensions: (
  config: CloudExtensionsPaginationConfiguration,
  input: ListExtensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtensionsCommandOutput, NonNullable<ListExtensionsCommandOutput["items"]>[number]> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListExtensionsCommandInput,
  ListExtensionsCommandOutput,
  NonNullable<ListExtensionsCommandOutput["items"]>[number]
>(CloudExtensionsClient, ListExtensionsCommand, "nextToken", "nextToken", "maxResults", "items");
