// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListProfileEntriesCommandOutput> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListProfileEntriesCommandInput,
  ListProfileEntriesCommandOutput
>(CloudExtensionsClient, ListProfileEntriesCommand, "nextToken", "nextToken", "maxResults");
