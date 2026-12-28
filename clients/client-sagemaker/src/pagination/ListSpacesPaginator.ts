// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSpacesCommand, ListSpacesCommandInput, ListSpacesCommandOutput } from "../commands/ListSpacesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpaces: (
  config: SageMakerPaginationConfiguration,
  input: ListSpacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesCommandOutput, NonNullable<ListSpacesCommandOutput["Spaces"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListSpacesCommandInput,
  ListSpacesCommandOutput,
  NonNullable<ListSpacesCommandOutput["Spaces"]>[number]
>(SageMakerClient, ListSpacesCommand, "NextToken", "NextToken", "MaxResults", "Spaces");
