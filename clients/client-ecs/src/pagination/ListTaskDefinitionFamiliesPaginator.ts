// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaskDefinitionFamiliesCommand,
  ListTaskDefinitionFamiliesCommandInput,
  ListTaskDefinitionFamiliesCommandOutput,
} from "../commands/ListTaskDefinitionFamiliesCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskDefinitionFamilies: (
  config: ECSPaginationConfiguration,
  input: ListTaskDefinitionFamiliesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaskDefinitionFamiliesCommandOutput, NonNullable<ListTaskDefinitionFamiliesCommandOutput["families"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListTaskDefinitionFamiliesCommandInput,
  ListTaskDefinitionFamiliesCommandOutput,
  NonNullable<ListTaskDefinitionFamiliesCommandOutput["families"]>[number]
>(ECSClient, ListTaskDefinitionFamiliesCommand, "nextToken", "nextToken", "maxResults", "families");
