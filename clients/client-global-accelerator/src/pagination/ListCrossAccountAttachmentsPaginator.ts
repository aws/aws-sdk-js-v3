// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCrossAccountAttachmentsCommand,
  ListCrossAccountAttachmentsCommandInput,
  ListCrossAccountAttachmentsCommandOutput,
} from "../commands/ListCrossAccountAttachmentsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCrossAccountAttachments: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCrossAccountAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCrossAccountAttachmentsCommandOutput, NonNullable<ListCrossAccountAttachmentsCommandOutput["CrossAccountAttachments"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCrossAccountAttachmentsCommandInput,
  ListCrossAccountAttachmentsCommandOutput,
  NonNullable<ListCrossAccountAttachmentsCommandOutput["CrossAccountAttachments"]>[number]
>(GlobalAcceleratorClient, ListCrossAccountAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "CrossAccountAttachments");
