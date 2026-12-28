// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomRoutingListenersCommand,
  ListCustomRoutingListenersCommandInput,
  ListCustomRoutingListenersCommandOutput,
} from "../commands/ListCustomRoutingListenersCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomRoutingListeners: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCustomRoutingListenersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomRoutingListenersCommandOutput, NonNullable<ListCustomRoutingListenersCommandOutput["Listeners"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCustomRoutingListenersCommandInput,
  ListCustomRoutingListenersCommandOutput,
  NonNullable<ListCustomRoutingListenersCommandOutput["Listeners"]>[number]
>(GlobalAcceleratorClient, ListCustomRoutingListenersCommand, "NextToken", "NextToken", "MaxResults", "Listeners");
