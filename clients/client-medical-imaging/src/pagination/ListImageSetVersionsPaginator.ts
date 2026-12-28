// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageSetVersionsCommand,
  ListImageSetVersionsCommandInput,
  ListImageSetVersionsCommandOutput,
} from "../commands/ListImageSetVersionsCommand";
import { MedicalImagingClient } from "../MedicalImagingClient";
import type { MedicalImagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageSetVersions: (
  config: MedicalImagingPaginationConfiguration,
  input: ListImageSetVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageSetVersionsCommandOutput, NonNullable<ListImageSetVersionsCommandOutput["imageSetPropertiesList"]>[number]> = createPaginator<
  MedicalImagingPaginationConfiguration,
  ListImageSetVersionsCommandInput,
  ListImageSetVersionsCommandOutput,
  NonNullable<ListImageSetVersionsCommandOutput["imageSetPropertiesList"]>[number]
>(MedicalImagingClient, ListImageSetVersionsCommand, "nextToken", "nextToken", "maxResults", "imageSetPropertiesList");
