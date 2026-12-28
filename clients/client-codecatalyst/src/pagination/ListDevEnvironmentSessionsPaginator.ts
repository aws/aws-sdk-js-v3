// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListDevEnvironmentSessionsCommand,
  ListDevEnvironmentSessionsCommandInput,
  ListDevEnvironmentSessionsCommandOutput,
} from "../commands/ListDevEnvironmentSessionsCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevEnvironmentSessions: (
  config: CodeCatalystPaginationConfiguration,
  input: ListDevEnvironmentSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevEnvironmentSessionsCommandOutput, NonNullable<ListDevEnvironmentSessionsCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListDevEnvironmentSessionsCommandInput,
  ListDevEnvironmentSessionsCommandOutput,
  NonNullable<ListDevEnvironmentSessionsCommandOutput["items"]>[number]
>(CodeCatalystClient, ListDevEnvironmentSessionsCommand, "nextToken", "nextToken", "maxResults", "items");
