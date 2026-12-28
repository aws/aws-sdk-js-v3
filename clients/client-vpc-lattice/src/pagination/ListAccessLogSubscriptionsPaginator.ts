// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessLogSubscriptionsCommand,
  ListAccessLogSubscriptionsCommandInput,
  ListAccessLogSubscriptionsCommandOutput,
} from "../commands/ListAccessLogSubscriptionsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessLogSubscriptions: (
  config: VPCLatticePaginationConfiguration,
  input: ListAccessLogSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessLogSubscriptionsCommandOutput, NonNullable<ListAccessLogSubscriptionsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListAccessLogSubscriptionsCommandInput,
  ListAccessLogSubscriptionsCommandOutput,
  NonNullable<ListAccessLogSubscriptionsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListAccessLogSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "items");
