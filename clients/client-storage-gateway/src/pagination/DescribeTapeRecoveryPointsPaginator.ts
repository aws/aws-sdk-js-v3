// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTapeRecoveryPointsCommand,
  DescribeTapeRecoveryPointsCommandInput,
  DescribeTapeRecoveryPointsCommandOutput,
} from "../commands/DescribeTapeRecoveryPointsCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTapeRecoveryPoints: (
  config: StorageGatewayPaginationConfiguration,
  input: DescribeTapeRecoveryPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTapeRecoveryPointsCommandOutput, NonNullable<DescribeTapeRecoveryPointsCommandOutput["TapeRecoveryPointInfos"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  DescribeTapeRecoveryPointsCommandInput,
  DescribeTapeRecoveryPointsCommandOutput,
  NonNullable<DescribeTapeRecoveryPointsCommandOutput["TapeRecoveryPointInfos"]>[number]
>(StorageGatewayClient, DescribeTapeRecoveryPointsCommand, "Marker", "Marker", "Limit", "TapeRecoveryPointInfos");
