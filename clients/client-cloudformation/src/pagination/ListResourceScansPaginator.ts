// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListResourceScansCommand,
  ListResourceScansCommandInput,
  ListResourceScansCommandOutput,
} from "../commands/ListResourceScansCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceScans: (
  config: CloudFormationPaginationConfiguration,
  input: ListResourceScansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceScansCommandOutput, NonNullable<ListResourceScansCommandOutput["ResourceScanSummaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListResourceScansCommandInput,
  ListResourceScansCommandOutput,
  NonNullable<ListResourceScansCommandOutput["ResourceScanSummaries"]>[number]
>(CloudFormationClient, ListResourceScansCommand, "NextToken", "NextToken", "MaxResults", "ResourceScanSummaries");
