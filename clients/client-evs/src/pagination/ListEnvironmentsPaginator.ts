// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentsCommand,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
} from "../commands/ListEnvironmentsCommand";
import { EvsClient } from "../EvsClient";
import type { EvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironments: (
  config: EvsPaginationConfiguration,
  input: ListEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["environmentSummaries"]>[number]> = createPaginator<
  EvsPaginationConfiguration,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
  NonNullable<ListEnvironmentsCommandOutput["environmentSummaries"]>[number]
>(EvsClient, ListEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "environmentSummaries");
