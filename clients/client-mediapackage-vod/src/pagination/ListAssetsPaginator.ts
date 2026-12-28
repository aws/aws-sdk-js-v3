// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAssetsCommand, ListAssetsCommandInput, ListAssetsCommandOutput } from "../commands/ListAssetsCommand";
import { MediaPackageVodClient } from "../MediaPackageVodClient";
import type { MediaPackageVodPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssets: (
  config: MediaPackageVodPaginationConfiguration,
  input: ListAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetsCommandOutput, NonNullable<ListAssetsCommandOutput["Assets"]>[number]> = createPaginator<
  MediaPackageVodPaginationConfiguration,
  ListAssetsCommandInput,
  ListAssetsCommandOutput,
  NonNullable<ListAssetsCommandOutput["Assets"]>[number]
>(MediaPackageVodClient, ListAssetsCommand, "NextToken", "NextToken", "MaxResults", "Assets");
