// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListResourceScanResourcesCommand,
  ListResourceScanResourcesCommandInput,
  ListResourceScanResourcesCommandOutput,
} from "../commands/ListResourceScanResourcesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceScanResources: (
  config: CloudFormationPaginationConfiguration,
  input: ListResourceScanResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceScanResourcesCommandOutput, NonNullable<ListResourceScanResourcesCommandOutput["Resources"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListResourceScanResourcesCommandInput,
  ListResourceScanResourcesCommandOutput,
  NonNullable<ListResourceScanResourcesCommandOutput["Resources"]>[number]
>(CloudFormationClient, ListResourceScanResourcesCommand, "NextToken", "NextToken", "MaxResults", "Resources");
