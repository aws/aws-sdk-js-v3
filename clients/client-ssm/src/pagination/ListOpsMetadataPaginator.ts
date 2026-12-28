// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpsMetadataCommand,
  ListOpsMetadataCommandInput,
  ListOpsMetadataCommandOutput,
} from "../commands/ListOpsMetadataCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpsMetadata: (
  config: SSMPaginationConfiguration,
  input: ListOpsMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpsMetadataCommandOutput, NonNullable<ListOpsMetadataCommandOutput["OpsMetadataList"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListOpsMetadataCommandInput,
  ListOpsMetadataCommandOutput,
  NonNullable<ListOpsMetadataCommandOutput["OpsMetadataList"]>[number]
>(SSMClient, ListOpsMetadataCommand, "NextToken", "NextToken", "MaxResults", "OpsMetadataList");
