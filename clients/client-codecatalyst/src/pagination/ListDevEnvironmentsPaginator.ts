// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListDevEnvironmentsCommand,
  ListDevEnvironmentsCommandInput,
  ListDevEnvironmentsCommandOutput,
} from "../commands/ListDevEnvironmentsCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevEnvironments: (
  config: CodeCatalystPaginationConfiguration,
  input: ListDevEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevEnvironmentsCommandOutput, NonNullable<ListDevEnvironmentsCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListDevEnvironmentsCommandInput,
  ListDevEnvironmentsCommandOutput,
  NonNullable<ListDevEnvironmentsCommandOutput["items"]>[number]
>(CodeCatalystClient, ListDevEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "items");
