// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTapesCommand,
  DescribeTapesCommandInput,
  DescribeTapesCommandOutput,
} from "../commands/DescribeTapesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTapes: (
  config: StorageGatewayPaginationConfiguration,
  input: DescribeTapesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTapesCommandOutput, NonNullable<DescribeTapesCommandOutput["Tapes"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  DescribeTapesCommandInput,
  DescribeTapesCommandOutput,
  NonNullable<DescribeTapesCommandOutput["Tapes"]>[number]
>(StorageGatewayClient, DescribeTapesCommand, "Marker", "Marker", "Limit", "Tapes");
