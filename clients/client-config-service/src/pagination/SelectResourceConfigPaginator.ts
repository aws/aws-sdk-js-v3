// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SelectResourceConfigCommand,
  SelectResourceConfigCommandInput,
  SelectResourceConfigCommandOutput,
} from "../commands/SelectResourceConfigCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSelectResourceConfig: (
  config: ConfigServicePaginationConfiguration,
  input: SelectResourceConfigCommandInput,
  ...rest: any[]
) => ItemsPaginator<SelectResourceConfigCommandOutput, NonNullable<SelectResourceConfigCommandOutput["Results"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  SelectResourceConfigCommandInput,
  SelectResourceConfigCommandOutput,
  NonNullable<SelectResourceConfigCommandOutput["Results"]>[number]
>(ConfigServiceClient, SelectResourceConfigCommand, "NextToken", "NextToken", "Limit", "Results");
