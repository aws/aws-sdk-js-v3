// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaskDefinitionsCommand,
  ListTaskDefinitionsCommandInput,
  ListTaskDefinitionsCommandOutput,
} from "../commands/ListTaskDefinitionsCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskDefinitions: (
  config: ECSPaginationConfiguration,
  input: ListTaskDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaskDefinitionsCommandOutput, NonNullable<ListTaskDefinitionsCommandOutput["taskDefinitionArns"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListTaskDefinitionsCommandInput,
  ListTaskDefinitionsCommandOutput,
  NonNullable<ListTaskDefinitionsCommandOutput["taskDefinitionArns"]>[number]
>(ECSClient, ListTaskDefinitionsCommand, "nextToken", "nextToken", "maxResults", "taskDefinitionArns");
