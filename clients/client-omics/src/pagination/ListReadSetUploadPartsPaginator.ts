// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadSetUploadPartsCommand,
  ListReadSetUploadPartsCommandInput,
  ListReadSetUploadPartsCommandOutput,
} from "../commands/ListReadSetUploadPartsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadSetUploadParts: (
  config: OmicsPaginationConfiguration,
  input: ListReadSetUploadPartsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadSetUploadPartsCommandOutput, NonNullable<ListReadSetUploadPartsCommandOutput["parts"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReadSetUploadPartsCommandInput,
  ListReadSetUploadPartsCommandOutput,
  NonNullable<ListReadSetUploadPartsCommandOutput["parts"]>[number]
>(OmicsClient, ListReadSetUploadPartsCommand, "nextToken", "nextToken", "maxResults", "parts");
