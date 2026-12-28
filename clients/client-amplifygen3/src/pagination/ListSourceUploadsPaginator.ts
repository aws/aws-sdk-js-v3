// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListSourceUploadsCommand,
  ListSourceUploadsCommandInput,
  ListSourceUploadsCommandOutput,
} from "../commands/ListSourceUploadsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceUploads: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListSourceUploadsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceUploadsCommandOutput, NonNullable<ListSourceUploadsCommandOutput["SourceUploads"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListSourceUploadsCommandInput,
  ListSourceUploadsCommandOutput,
  NonNullable<ListSourceUploadsCommandOutput["SourceUploads"]>[number]
>(AmplifyGen3Client, ListSourceUploadsCommand, "NextToken", "NextToken", "MaxResults", "SourceUploads");
