// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListVolumesCommand, ListVolumesCommandInput, ListVolumesCommandOutput } from "../commands/ListVolumesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVolumes: (
  config: StorageGatewayPaginationConfiguration,
  input: ListVolumesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVolumesCommandOutput, NonNullable<ListVolumesCommandOutput["VolumeInfos"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListVolumesCommandInput,
  ListVolumesCommandOutput,
  NonNullable<ListVolumesCommandOutput["VolumeInfos"]>[number]
>(StorageGatewayClient, ListVolumesCommand, "Marker", "Marker", "Limit", "VolumeInfos");
