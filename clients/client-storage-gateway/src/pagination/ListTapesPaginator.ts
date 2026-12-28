// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTapesCommand, ListTapesCommandInput, ListTapesCommandOutput } from "../commands/ListTapesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTapes: (
  config: StorageGatewayPaginationConfiguration,
  input: ListTapesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTapesCommandOutput, NonNullable<ListTapesCommandOutput["TapeInfos"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListTapesCommandInput,
  ListTapesCommandOutput,
  NonNullable<ListTapesCommandOutput["TapeInfos"]>[number]
>(StorageGatewayClient, ListTapesCommand, "Marker", "Marker", "Limit", "TapeInfos");
