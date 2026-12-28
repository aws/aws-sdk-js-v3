// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultipartReadSetUploadsCommand,
  ListMultipartReadSetUploadsCommandInput,
  ListMultipartReadSetUploadsCommandOutput,
} from "../commands/ListMultipartReadSetUploadsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultipartReadSetUploads: (
  config: OmicsPaginationConfiguration,
  input: ListMultipartReadSetUploadsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultipartReadSetUploadsCommandOutput, NonNullable<ListMultipartReadSetUploadsCommandOutput["uploads"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListMultipartReadSetUploadsCommandInput,
  ListMultipartReadSetUploadsCommandOutput,
  NonNullable<ListMultipartReadSetUploadsCommandOutput["uploads"]>[number]
>(OmicsClient, ListMultipartReadSetUploadsCommand, "nextToken", "nextToken", "maxResults", "uploads");
