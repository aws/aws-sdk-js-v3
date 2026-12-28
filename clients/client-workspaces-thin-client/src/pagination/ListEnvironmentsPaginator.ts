// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentsCommand,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
} from "../commands/ListEnvironmentsCommand";
import { WorkSpacesThinClientClient } from "../WorkSpacesThinClientClient";
import type { WorkSpacesThinClientPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironments: (
  config: WorkSpacesThinClientPaginationConfiguration,
  input: ListEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]> = createPaginator<
  WorkSpacesThinClientPaginationConfiguration,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
  NonNullable<ListEnvironmentsCommandOutput["environments"]>[number]
>(WorkSpacesThinClientClient, ListEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "environments");
