// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetFreeTierUsageCommand,
  GetFreeTierUsageCommandInput,
  GetFreeTierUsageCommandOutput,
} from "../commands/GetFreeTierUsageCommand";
import { FreeTierClient } from "../FreeTierClient";
import type { FreeTierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFreeTierUsage: (
  config: FreeTierPaginationConfiguration,
  input: GetFreeTierUsageCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFreeTierUsageCommandOutput, NonNullable<GetFreeTierUsageCommandOutput["freeTierUsages"]>[number]> = createPaginator<
  FreeTierPaginationConfiguration,
  GetFreeTierUsageCommandInput,
  GetFreeTierUsageCommandOutput,
  NonNullable<GetFreeTierUsageCommandOutput["freeTierUsages"]>[number]
>(FreeTierClient, GetFreeTierUsageCommand, "nextToken", "nextToken", "maxResults", "freeTierUsages");
