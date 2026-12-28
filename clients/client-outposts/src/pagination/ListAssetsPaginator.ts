// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAssetsCommand, ListAssetsCommandInput, ListAssetsCommandOutput } from "../commands/ListAssetsCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssets: (
  config: OutpostsPaginationConfiguration,
  input: ListAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetsCommandOutput, NonNullable<ListAssetsCommandOutput["Assets"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListAssetsCommandInput,
  ListAssetsCommandOutput,
  NonNullable<ListAssetsCommandOutput["Assets"]>[number]
>(OutpostsClient, ListAssetsCommand, "NextToken", "NextToken", "MaxResults", "Assets");
