// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  DescribeContinuousExportsCommand,
  DescribeContinuousExportsCommandInput,
  DescribeContinuousExportsCommandOutput,
} from "../commands/DescribeContinuousExportsCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeContinuousExports: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: DescribeContinuousExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeContinuousExportsCommandOutput, NonNullable<DescribeContinuousExportsCommandOutput["descriptions"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  DescribeContinuousExportsCommandInput,
  DescribeContinuousExportsCommandOutput,
  NonNullable<DescribeContinuousExportsCommandOutput["descriptions"]>[number]
>(ApplicationDiscoveryServiceClient, DescribeContinuousExportsCommand, "nextToken", "nextToken", "maxResults", "descriptions");
