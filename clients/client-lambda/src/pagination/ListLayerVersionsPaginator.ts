// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLayerVersionsCommand,
  ListLayerVersionsCommandInput,
  ListLayerVersionsCommandOutput,
} from "../commands/ListLayerVersionsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLayerVersions: (
  config: LambdaPaginationConfiguration,
  input: ListLayerVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLayerVersionsCommandOutput, NonNullable<ListLayerVersionsCommandOutput["LayerVersions"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListLayerVersionsCommandInput,
  ListLayerVersionsCommandOutput,
  NonNullable<ListLayerVersionsCommandOutput["LayerVersions"]>[number]
>(LambdaClient, ListLayerVersionsCommand, "Marker", "NextMarker", "MaxItems", "LayerVersions");
