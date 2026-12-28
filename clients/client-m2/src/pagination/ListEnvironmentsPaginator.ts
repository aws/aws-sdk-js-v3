// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentsCommand,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
} from "../commands/ListEnvironmentsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironments: (
  config: M2PaginationConfiguration,
  input: ListEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
  NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]
>(M2Client, ListEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "environments");
