// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListResourceScanRelatedResourcesCommand,
  ListResourceScanRelatedResourcesCommandInput,
  ListResourceScanRelatedResourcesCommandOutput,
} from "../commands/ListResourceScanRelatedResourcesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceScanRelatedResources: (
  config: CloudFormationPaginationConfiguration,
  input: ListResourceScanRelatedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceScanRelatedResourcesCommandOutput, NonNullable<ListResourceScanRelatedResourcesCommandOutput["RelatedResources"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListResourceScanRelatedResourcesCommandInput,
  ListResourceScanRelatedResourcesCommandOutput,
  NonNullable<ListResourceScanRelatedResourcesCommandOutput["RelatedResources"]>[number]
>(CloudFormationClient, ListResourceScanRelatedResourcesCommand, "NextToken", "NextToken", "MaxResults", "RelatedResources");
