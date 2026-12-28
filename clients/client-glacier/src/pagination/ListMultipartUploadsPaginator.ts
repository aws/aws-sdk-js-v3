// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultipartUploadsCommand,
  ListMultipartUploadsCommandInput,
  ListMultipartUploadsCommandOutput,
} from "../commands/ListMultipartUploadsCommand";
import { GlacierClient } from "../GlacierClient";
import type { GlacierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultipartUploads: (
  config: GlacierPaginationConfiguration,
  input: ListMultipartUploadsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultipartUploadsCommandOutput, NonNullable<ListMultipartUploadsCommandOutput["UploadsList"]>[number]> = createPaginator<
  GlacierPaginationConfiguration,
  ListMultipartUploadsCommandInput,
  ListMultipartUploadsCommandOutput,
  NonNullable<ListMultipartUploadsCommandOutput["UploadsList"]>[number]
>(GlacierClient, ListMultipartUploadsCommand, "marker", "Marker", "limit", "UploadsList");
