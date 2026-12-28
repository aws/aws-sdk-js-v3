// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAliasesCommand, ListAliasesCommandInput, ListAliasesCommandOutput } from "../commands/ListAliasesCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAliases: (
  config: KMSPaginationConfiguration,
  input: ListAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListAliasesCommandInput,
  ListAliasesCommandOutput,
  NonNullable<ListAliasesCommandOutput["Aliases"]>[number]
>(KMSClient, ListAliasesCommand, "Marker", "NextMarker", "Limit", "Aliases");
