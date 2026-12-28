// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionTypesCommand,
  ListConnectionTypesCommandInput,
  ListConnectionTypesCommandOutput,
} from "../commands/ListConnectionTypesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionTypes: (
  config: GluePaginationConfiguration,
  input: ListConnectionTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionTypesCommandOutput, NonNullable<ListConnectionTypesCommandOutput["ConnectionTypes"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListConnectionTypesCommandInput,
  ListConnectionTypesCommandOutput,
  NonNullable<ListConnectionTypesCommandOutput["ConnectionTypes"]>[number]
>(GlueClient, ListConnectionTypesCommand, "NextToken", "NextToken", "MaxResults", "ConnectionTypes");
