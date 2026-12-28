// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFacesCommand, ListFacesCommandInput, ListFacesCommandOutput } from "../commands/ListFacesCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFaces: (
  config: RekognitionPaginationConfiguration,
  input: ListFacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFacesCommandOutput, NonNullable<ListFacesCommandOutput["Faces"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListFacesCommandInput,
  ListFacesCommandOutput,
  NonNullable<ListFacesCommandOutput["Faces"]>[number]
>(RekognitionClient, ListFacesCommand, "NextToken", "NextToken", "MaxResults", "Faces");
