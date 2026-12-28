// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageScanFindingsCommand,
  ListImageScanFindingsCommandInput,
  ListImageScanFindingsCommandOutput,
} from "../commands/ListImageScanFindingsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageScanFindings: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImageScanFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageScanFindingsCommandOutput, NonNullable<ListImageScanFindingsCommandOutput["findings"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImageScanFindingsCommandInput,
  ListImageScanFindingsCommandOutput,
  NonNullable<ListImageScanFindingsCommandOutput["findings"]>[number]
>(ImagebuilderClient, ListImageScanFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
