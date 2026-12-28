// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImagesInRecycleBinCommand,
  ListImagesInRecycleBinCommandInput,
  ListImagesInRecycleBinCommandOutput,
} from "../commands/ListImagesInRecycleBinCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImagesInRecycleBin: (
  config: EC2PaginationConfiguration,
  input: ListImagesInRecycleBinCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagesInRecycleBinCommandOutput, NonNullable<ListImagesInRecycleBinCommandOutput["Images"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  ListImagesInRecycleBinCommandInput,
  ListImagesInRecycleBinCommandOutput,
  NonNullable<ListImagesInRecycleBinCommandOutput["Images"]>[number]
>(EC2Client, ListImagesInRecycleBinCommand, "NextToken", "NextToken", "MaxResults", "Images");
