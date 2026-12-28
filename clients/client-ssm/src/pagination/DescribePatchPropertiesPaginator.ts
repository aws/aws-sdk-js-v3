// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePatchPropertiesCommand,
  DescribePatchPropertiesCommandInput,
  DescribePatchPropertiesCommandOutput,
} from "../commands/DescribePatchPropertiesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePatchProperties: (
  config: SSMPaginationConfiguration,
  input: DescribePatchPropertiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePatchPropertiesCommandOutput, NonNullable<DescribePatchPropertiesCommandOutput["Properties"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribePatchPropertiesCommandInput,
  DescribePatchPropertiesCommandOutput,
  NonNullable<DescribePatchPropertiesCommandOutput["Properties"]>[number]
>(SSMClient, DescribePatchPropertiesCommand, "NextToken", "NextToken", "MaxResults", "Properties");
