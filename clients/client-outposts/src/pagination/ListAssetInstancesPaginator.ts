// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetInstancesCommand,
  ListAssetInstancesCommandInput,
  ListAssetInstancesCommandOutput,
} from "../commands/ListAssetInstancesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetInstances: (
  config: OutpostsPaginationConfiguration,
  input: ListAssetInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetInstancesCommandOutput, NonNullable<ListAssetInstancesCommandOutput["AssetInstances"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListAssetInstancesCommandInput,
  ListAssetInstancesCommandOutput,
  NonNullable<ListAssetInstancesCommandOutput["AssetInstances"]>[number]
>(OutpostsClient, ListAssetInstancesCommand, "NextToken", "NextToken", "MaxResults", "AssetInstances");
