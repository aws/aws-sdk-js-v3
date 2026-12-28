// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRetirableGrantsCommand,
  ListRetirableGrantsCommandInput,
  ListRetirableGrantsCommandOutput,
} from "../commands/ListRetirableGrantsCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRetirableGrants: (
  config: KMSPaginationConfiguration,
  input: ListRetirableGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRetirableGrantsCommandOutput, NonNullable<ListRetirableGrantsCommandOutput["Grants"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListRetirableGrantsCommandInput,
  ListRetirableGrantsCommandOutput,
  NonNullable<ListRetirableGrantsCommandOutput["Grants"]>[number]
>(KMSClient, ListRetirableGrantsCommand, "Marker", "NextMarker", "Limit", "Grants");
