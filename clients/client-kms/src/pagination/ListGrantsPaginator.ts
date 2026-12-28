// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGrantsCommand, ListGrantsCommandInput, ListGrantsCommandOutput } from "../commands/ListGrantsCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGrants: (
  config: KMSPaginationConfiguration,
  input: ListGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGrantsCommandOutput, NonNullable<ListGrantsCommandOutput["Grants"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListGrantsCommandInput,
  ListGrantsCommandOutput,
  NonNullable<ListGrantsCommandOutput["Grants"]>[number]
>(KMSClient, ListGrantsCommand, "Marker", "NextMarker", "Limit", "Grants");
