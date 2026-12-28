// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListListenersCommand,
  ListListenersCommandInput,
  ListListenersCommandOutput,
} from "../commands/ListListenersCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListListeners: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListListenersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListListenersCommandOutput, NonNullable<ListListenersCommandOutput["Listeners"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListListenersCommandInput,
  ListListenersCommandOutput,
  NonNullable<ListListenersCommandOutput["Listeners"]>[number]
>(GlobalAcceleratorClient, ListListenersCommand, "NextToken", "NextToken", "MaxResults", "Listeners");
