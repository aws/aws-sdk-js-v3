// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntitiesCommand,
  ListEntitiesCommandInput,
  ListEntitiesCommandOutput,
} from "../commands/ListEntitiesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntities: (
  config: GluePaginationConfiguration,
  input: ListEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntitiesCommandOutput, NonNullable<ListEntitiesCommandOutput["Entities"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListEntitiesCommandInput,
  ListEntitiesCommandOutput,
  NonNullable<ListEntitiesCommandOutput["Entities"]>[number]
>(GlueClient, ListEntitiesCommand, "NextToken", "NextToken", "", "Entities");
