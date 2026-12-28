// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListConfiguredModelAlgorithmsCommand,
  ListConfiguredModelAlgorithmsCommandInput,
  ListConfiguredModelAlgorithmsCommandOutput,
} from "../commands/ListConfiguredModelAlgorithmsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredModelAlgorithms: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListConfiguredModelAlgorithmsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredModelAlgorithmsCommandOutput, NonNullable<ListConfiguredModelAlgorithmsCommandOutput["configuredModelAlgorithms"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListConfiguredModelAlgorithmsCommandInput,
  ListConfiguredModelAlgorithmsCommandOutput,
  NonNullable<ListConfiguredModelAlgorithmsCommandOutput["configuredModelAlgorithms"]>[number]
>(CleanRoomsMLClient, ListConfiguredModelAlgorithmsCommand, "nextToken", "nextToken", "maxResults", "configuredModelAlgorithms");
