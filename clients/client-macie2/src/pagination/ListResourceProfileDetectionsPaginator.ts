// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceProfileDetectionsCommand,
  ListResourceProfileDetectionsCommandInput,
  ListResourceProfileDetectionsCommandOutput,
} from "../commands/ListResourceProfileDetectionsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceProfileDetections: (
  config: Macie2PaginationConfiguration,
  input: ListResourceProfileDetectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceProfileDetectionsCommandOutput, NonNullable<ListResourceProfileDetectionsCommandOutput["detections"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListResourceProfileDetectionsCommandInput,
  ListResourceProfileDetectionsCommandOutput,
  NonNullable<ListResourceProfileDetectionsCommandOutput["detections"]>[number]
>(Macie2Client, ListResourceProfileDetectionsCommand, "nextToken", "nextToken", "maxResults", "detections");
