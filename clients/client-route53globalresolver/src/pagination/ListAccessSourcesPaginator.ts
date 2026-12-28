// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessSourcesCommand,
  ListAccessSourcesCommandInput,
  ListAccessSourcesCommandOutput,
} from "../commands/ListAccessSourcesCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessSources: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListAccessSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessSourcesCommandOutput, NonNullable<ListAccessSourcesCommandOutput["accessSources"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListAccessSourcesCommandInput,
  ListAccessSourcesCommandOutput,
  NonNullable<ListAccessSourcesCommandOutput["accessSources"]>[number]
>(Route53GlobalResolverClient, ListAccessSourcesCommand, "nextToken", "nextToken", "maxResults", "accessSources");
