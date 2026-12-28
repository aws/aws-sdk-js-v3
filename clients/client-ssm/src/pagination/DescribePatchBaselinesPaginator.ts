// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePatchBaselinesCommand,
  DescribePatchBaselinesCommandInput,
  DescribePatchBaselinesCommandOutput,
} from "../commands/DescribePatchBaselinesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePatchBaselines: (
  config: SSMPaginationConfiguration,
  input: DescribePatchBaselinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePatchBaselinesCommandOutput, NonNullable<DescribePatchBaselinesCommandOutput["BaselineIdentities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribePatchBaselinesCommandInput,
  DescribePatchBaselinesCommandOutput,
  NonNullable<DescribePatchBaselinesCommandOutput["BaselineIdentities"]>[number]
>(SSMClient, DescribePatchBaselinesCommand, "NextToken", "NextToken", "MaxResults", "BaselineIdentities");
