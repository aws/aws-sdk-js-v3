// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterExtensionVersionsCommand,
  ListClusterExtensionVersionsCommandInput,
  ListClusterExtensionVersionsCommandOutput,
} from "../commands/ListClusterExtensionVersionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterExtensionVersions: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterExtensionVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterExtensionVersionsCommandOutput, NonNullable<ListClusterExtensionVersionsCommandOutput["ExtensionVersions"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterExtensionVersionsCommandInput,
  ListClusterExtensionVersionsCommandOutput,
  NonNullable<ListClusterExtensionVersionsCommandOutput["ExtensionVersions"]>[number]
>(SageMakerClient, ListClusterExtensionVersionsCommand, "NextToken", "NextToken", "MaxResults", "ExtensionVersions");
