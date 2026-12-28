// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKeyRotationsCommand,
  ListKeyRotationsCommandInput,
  ListKeyRotationsCommandOutput,
} from "../commands/ListKeyRotationsCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeyRotations: (
  config: KMSPaginationConfiguration,
  input: ListKeyRotationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeyRotationsCommandOutput, NonNullable<ListKeyRotationsCommandOutput["Rotations"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListKeyRotationsCommandInput,
  ListKeyRotationsCommandOutput,
  NonNullable<ListKeyRotationsCommandOutput["Rotations"]>[number]
>(KMSClient, ListKeyRotationsCommand, "Marker", "NextMarker", "Limit", "Rotations");
