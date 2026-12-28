// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListVolumesCommand, ListVolumesCommandInput, ListVolumesCommandOutput } from "../commands/ListVolumesCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVolumes: (
  config: DeadlinePaginationConfiguration,
  input: ListVolumesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVolumesCommandOutput, NonNullable<ListVolumesCommandOutput["volumes"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListVolumesCommandInput,
  ListVolumesCommandOutput,
  NonNullable<ListVolumesCommandOutput["volumes"]>[number]
>(DeadlineClient, ListVolumesCommand, "nextToken", "nextToken", "maxResults", "volumes");
