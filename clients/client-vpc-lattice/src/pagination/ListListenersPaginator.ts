// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListListenersCommand,
  ListListenersCommandInput,
  ListListenersCommandOutput,
} from "../commands/ListListenersCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListListeners: (
  config: VPCLatticePaginationConfiguration,
  input: ListListenersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListListenersCommandOutput, NonNullable<ListListenersCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListListenersCommandInput,
  ListListenersCommandOutput,
  NonNullable<ListListenersCommandOutput["items"]>[number]
>(VPCLatticeClient, ListListenersCommand, "nextToken", "nextToken", "maxResults", "items");
