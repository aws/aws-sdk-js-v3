// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArtifactsCommand,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
} from "../commands/ListArtifactsCommand";
import { DeviceFarmClient } from "../DeviceFarmClient";
import type { DeviceFarmPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArtifacts: (
  config: DeviceFarmPaginationConfiguration,
  input: ListArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArtifactsCommandOutput, NonNullable<ListArtifactsCommandOutput["artifacts"]>[number]> = createPaginator<
  DeviceFarmPaginationConfiguration,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
  NonNullable<ListArtifactsCommandOutput["artifacts"]>[number]
>(DeviceFarmClient, ListArtifactsCommand, "nextToken", "nextToken", "", "artifacts");
