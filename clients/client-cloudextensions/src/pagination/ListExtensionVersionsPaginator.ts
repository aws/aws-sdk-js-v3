// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListExtensionVersionsCommandOutput> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListExtensionVersionsCommandInput,
  ListExtensionVersionsCommandOutput
>(CloudExtensionsClient, ListExtensionVersionsCommand, "nextToken", "nextToken", "maxResults");
