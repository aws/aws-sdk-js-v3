// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMicrovmImagesCommand,
  ListMicrovmImagesCommandInput,
  ListMicrovmImagesCommandOutput,
} from "../commands/ListMicrovmImagesCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrovmImages: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListMicrovmImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrovmImagesCommandOutput, NonNullable<ListMicrovmImagesCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListMicrovmImagesCommandInput,
  ListMicrovmImagesCommandOutput,
  NonNullable<ListMicrovmImagesCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListMicrovmImagesCommand, "nextToken", "nextToken", "maxResults", "items");
