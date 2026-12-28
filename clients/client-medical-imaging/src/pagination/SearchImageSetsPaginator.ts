// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchImageSetsCommand,
  SearchImageSetsCommandInput,
  SearchImageSetsCommandOutput,
} from "../commands/SearchImageSetsCommand";
import { MedicalImagingClient } from "../MedicalImagingClient";
import type { MedicalImagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchImageSets: (
  config: MedicalImagingPaginationConfiguration,
  input: SearchImageSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchImageSetsCommandOutput, NonNullable<SearchImageSetsCommandOutput["imageSetsMetadataSummaries"]>[number]> = createPaginator<
  MedicalImagingPaginationConfiguration,
  SearchImageSetsCommandInput,
  SearchImageSetsCommandOutput,
  NonNullable<SearchImageSetsCommandOutput["imageSetsMetadataSummaries"]>[number]
>(MedicalImagingClient, SearchImageSetsCommand, "nextToken", "nextToken", "maxResults", "imageSetsMetadataSummaries");
