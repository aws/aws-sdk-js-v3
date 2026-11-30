// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListOmniSlosCommand,
  ListOmniSlosCommandInput,
  ListOmniSlosCommandOutput,
} from "../commands/ListOmniSlosCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOmniSlos: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListOmniSlosCommandInput,
  ...rest: any[]
) => Paginator<ListOmniSlosCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListOmniSlosCommandInput,
  ListOmniSlosCommandOutput
>(CloudWatchOmniClient, ListOmniSlosCommand, "nextToken", "nextToken", "maxResults");
