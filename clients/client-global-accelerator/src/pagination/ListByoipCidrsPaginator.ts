// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListByoipCidrsCommand,
  ListByoipCidrsCommandInput,
  ListByoipCidrsCommandOutput,
} from "../commands/ListByoipCidrsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListByoipCidrs: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListByoipCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListByoipCidrsCommandOutput, NonNullable<ListByoipCidrsCommandOutput["ByoipCidrs"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListByoipCidrsCommandInput,
  ListByoipCidrsCommandOutput,
  NonNullable<ListByoipCidrsCommandOutput["ByoipCidrs"]>[number]
>(GlobalAcceleratorClient, ListByoipCidrsCommand, "NextToken", "NextToken", "MaxResults", "ByoipCidrs");
