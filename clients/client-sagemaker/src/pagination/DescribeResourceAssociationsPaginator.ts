// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeResourceAssociationsCommand,
  DescribeResourceAssociationsCommandInput,
  DescribeResourceAssociationsCommandOutput,
} from "../commands/DescribeResourceAssociationsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeResourceAssociations: (
  config: SageMakerPaginationConfiguration,
  input: DescribeResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeResourceAssociationsCommandOutput, NonNullable<DescribeResourceAssociationsCommandOutput["ResourceAssociations"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  DescribeResourceAssociationsCommandInput,
  DescribeResourceAssociationsCommandOutput,
  NonNullable<DescribeResourceAssociationsCommandOutput["ResourceAssociations"]>[number]
>(SageMakerClient, DescribeResourceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ResourceAssociations");
