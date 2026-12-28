// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SelectAggregateResourceConfigCommand,
  SelectAggregateResourceConfigCommandInput,
  SelectAggregateResourceConfigCommandOutput,
} from "../commands/SelectAggregateResourceConfigCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSelectAggregateResourceConfig: (
  config: ConfigServicePaginationConfiguration,
  input: SelectAggregateResourceConfigCommandInput,
  ...rest: any[]
) => ItemsPaginator<SelectAggregateResourceConfigCommandOutput, NonNullable<SelectAggregateResourceConfigCommandOutput["Results"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  SelectAggregateResourceConfigCommandInput,
  SelectAggregateResourceConfigCommandOutput,
  NonNullable<SelectAggregateResourceConfigCommandOutput["Results"]>[number]
>(ConfigServiceClient, SelectAggregateResourceConfigCommand, "NextToken", "NextToken", "Limit", "Results");
