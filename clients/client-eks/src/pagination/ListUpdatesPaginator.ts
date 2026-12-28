// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUpdatesCommand, ListUpdatesCommandInput, ListUpdatesCommandOutput } from "../commands/ListUpdatesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUpdates: (
  config: EKSPaginationConfiguration,
  input: ListUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUpdatesCommandOutput, NonNullable<ListUpdatesCommandOutput["updateIds"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListUpdatesCommandInput,
  ListUpdatesCommandOutput,
  NonNullable<ListUpdatesCommandOutput["updateIds"]>[number]
>(EKSClient, ListUpdatesCommand, "nextToken", "nextToken", "maxResults", "updateIds");
