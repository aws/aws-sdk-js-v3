// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListEntityEventsCommand,
  ListEntityEventsCommandInput,
  ListEntityEventsCommandOutput,
} from "../commands/ListEntityEventsCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntityEvents: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListEntityEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntityEventsCommandOutput, NonNullable<ListEntityEventsCommandOutput["ChangeEvents"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListEntityEventsCommandInput,
  ListEntityEventsCommandOutput,
  NonNullable<ListEntityEventsCommandOutput["ChangeEvents"]>[number]
>(ApplicationSignalsClient, ListEntityEventsCommand, "NextToken", "NextToken", "MaxResults", "ChangeEvents");
