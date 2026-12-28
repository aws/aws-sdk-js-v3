// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBlueprintsCommand,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
} from "../commands/ListBlueprintsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBlueprints: (
  config: GluePaginationConfiguration,
  input: ListBlueprintsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBlueprintsCommandOutput, NonNullable<ListBlueprintsCommandOutput["Blueprints"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
  NonNullable<ListBlueprintsCommandOutput["Blueprints"]>[number]
>(GlueClient, ListBlueprintsCommand, "NextToken", "NextToken", "MaxResults", "Blueprints");
