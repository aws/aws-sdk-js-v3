// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterExtensionsCommand,
  ListClusterExtensionsCommandInput,
  ListClusterExtensionsCommandOutput,
} from "../commands/ListClusterExtensionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterExtensions: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterExtensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterExtensionsCommandOutput, NonNullable<ListClusterExtensionsCommandOutput["Extensions"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterExtensionsCommandInput,
  ListClusterExtensionsCommandOutput,
  NonNullable<ListClusterExtensionsCommandOutput["Extensions"]>[number]
>(SageMakerClient, ListClusterExtensionsCommand, "NextToken", "NextToken", "MaxResults", "Extensions");
