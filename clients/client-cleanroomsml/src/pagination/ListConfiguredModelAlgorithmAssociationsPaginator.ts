// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListConfiguredModelAlgorithmAssociationsCommand,
  ListConfiguredModelAlgorithmAssociationsCommandInput,
  ListConfiguredModelAlgorithmAssociationsCommandOutput,
} from "../commands/ListConfiguredModelAlgorithmAssociationsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredModelAlgorithmAssociations: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListConfiguredModelAlgorithmAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredModelAlgorithmAssociationsCommandOutput, NonNullable<ListConfiguredModelAlgorithmAssociationsCommandOutput["configuredModelAlgorithmAssociations"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListConfiguredModelAlgorithmAssociationsCommandInput,
  ListConfiguredModelAlgorithmAssociationsCommandOutput,
  NonNullable<ListConfiguredModelAlgorithmAssociationsCommandOutput["configuredModelAlgorithmAssociations"]>[number]
>(CleanRoomsMLClient, ListConfiguredModelAlgorithmAssociationsCommand, "nextToken", "nextToken", "maxResults", "configuredModelAlgorithmAssociations");
