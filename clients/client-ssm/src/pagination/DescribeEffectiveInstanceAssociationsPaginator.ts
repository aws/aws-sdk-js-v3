// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEffectiveInstanceAssociationsCommand,
  DescribeEffectiveInstanceAssociationsCommandInput,
  DescribeEffectiveInstanceAssociationsCommandOutput,
} from "../commands/DescribeEffectiveInstanceAssociationsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEffectiveInstanceAssociations: (
  config: SSMPaginationConfiguration,
  input: DescribeEffectiveInstanceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEffectiveInstanceAssociationsCommandOutput, NonNullable<DescribeEffectiveInstanceAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  DescribeEffectiveInstanceAssociationsCommandInput,
  DescribeEffectiveInstanceAssociationsCommandOutput,
  NonNullable<DescribeEffectiveInstanceAssociationsCommandOutput["Associations"]>[number]
>(SSMClient, DescribeEffectiveInstanceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
