// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBlueprintsCommand,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
} from "../commands/ListBlueprintsCommand";
import { TextractClient } from "../TextractClient";
import type { TextractPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBlueprints: (
  config: TextractPaginationConfiguration,
  input: ListBlueprintsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBlueprintsCommandOutput, NonNullable<ListBlueprintsCommandOutput["Blueprints"]>[number]> = createPaginator<
  TextractPaginationConfiguration,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
  NonNullable<ListBlueprintsCommandOutput["Blueprints"]>[number]
>(TextractClient, ListBlueprintsCommand, "NextToken", "NextToken", "MaxResults", "Blueprints");
