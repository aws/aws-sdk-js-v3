// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTapeArchivesCommand,
  DescribeTapeArchivesCommandInput,
  DescribeTapeArchivesCommandOutput,
} from "../commands/DescribeTapeArchivesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTapeArchives: (
  config: StorageGatewayPaginationConfiguration,
  input: DescribeTapeArchivesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTapeArchivesCommandOutput, NonNullable<DescribeTapeArchivesCommandOutput["TapeArchives"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  DescribeTapeArchivesCommandInput,
  DescribeTapeArchivesCommandOutput,
  NonNullable<DescribeTapeArchivesCommandOutput["TapeArchives"]>[number]
>(StorageGatewayClient, DescribeTapeArchivesCommand, "Marker", "Marker", "Limit", "TapeArchives");
