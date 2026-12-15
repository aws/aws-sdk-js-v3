// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListExtensionsCommandOutput> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListExtensionsCommandInput,
  ListExtensionsCommandOutput
>(CloudExtensionsClient, ListExtensionsCommand, "nextToken", "nextToken", "maxResults");
