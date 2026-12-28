// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLayersCommand, ListLayersCommandInput, ListLayersCommandOutput } from "../commands/ListLayersCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLayers: (
  config: LambdaPaginationConfiguration,
  input: ListLayersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLayersCommandOutput, NonNullable<ListLayersCommandOutput["Layers"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListLayersCommandInput,
  ListLayersCommandOutput,
  NonNullable<ListLayersCommandOutput["Layers"]>[number]
>(LambdaClient, ListLayersCommand, "Marker", "NextMarker", "MaxItems", "Layers");
