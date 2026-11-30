// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListObservationsCommand,
  ListObservationsCommandInput,
  ListObservationsCommandOutput,
} from "../commands/ListObservationsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListObservations: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListObservationsCommandInput,
  ...rest: any[]
) => Paginator<ListObservationsCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListObservationsCommandInput,
  ListObservationsCommandOutput
>(CloudWatchOmniClient, ListObservationsCommand, "nextToken", "nextToken", "maxResults");
