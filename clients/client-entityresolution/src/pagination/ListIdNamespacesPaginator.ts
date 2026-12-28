// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdNamespacesCommand,
  ListIdNamespacesCommandInput,
  ListIdNamespacesCommandOutput,
} from "../commands/ListIdNamespacesCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdNamespaces: (
  config: EntityResolutionPaginationConfiguration,
  input: ListIdNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdNamespacesCommandOutput, NonNullable<ListIdNamespacesCommandOutput["idNamespaceSummaries"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListIdNamespacesCommandInput,
  ListIdNamespacesCommandOutput,
  NonNullable<ListIdNamespacesCommandOutput["idNamespaceSummaries"]>[number]
>(EntityResolutionClient, ListIdNamespacesCommand, "nextToken", "nextToken", "maxResults", "idNamespaceSummaries");
