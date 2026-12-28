// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedMicrovmImagesCommand,
  ListManagedMicrovmImagesCommandInput,
  ListManagedMicrovmImagesCommandOutput,
} from "../commands/ListManagedMicrovmImagesCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedMicrovmImages: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListManagedMicrovmImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedMicrovmImagesCommandOutput, NonNullable<ListManagedMicrovmImagesCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListManagedMicrovmImagesCommandInput,
  ListManagedMicrovmImagesCommandOutput,
  NonNullable<ListManagedMicrovmImagesCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListManagedMicrovmImagesCommand, "nextToken", "nextToken", "maxResults", "items");
