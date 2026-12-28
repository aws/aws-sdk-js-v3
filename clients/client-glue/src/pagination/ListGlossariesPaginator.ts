// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGlossariesCommand,
  ListGlossariesCommandInput,
  ListGlossariesCommandOutput,
} from "../commands/ListGlossariesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGlossaries: (
  config: GluePaginationConfiguration,
  input: ListGlossariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGlossariesCommandOutput, NonNullable<ListGlossariesCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListGlossariesCommandInput,
  ListGlossariesCommandOutput,
  NonNullable<ListGlossariesCommandOutput["Items"]>[number]
>(GlueClient, ListGlossariesCommand, "NextToken", "NextToken", "MaxResults", "Items");
