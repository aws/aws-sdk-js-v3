// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePatchGroupsCommand,
  DescribePatchGroupsCommandInput,
  DescribePatchGroupsCommandOutput,
} from "../commands/DescribePatchGroupsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePatchGroups: (
  config: SSMPaginationConfiguration,
  input: DescribePatchGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePatchGroupsCommandOutput, NonNullable<DescribePatchGroupsCommandOutput["Mappings"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribePatchGroupsCommandInput,
  DescribePatchGroupsCommandOutput,
  NonNullable<DescribePatchGroupsCommandOutput["Mappings"]>[number]
>(SSMClient, DescribePatchGroupsCommand, "NextToken", "NextToken", "MaxResults", "Mappings");
