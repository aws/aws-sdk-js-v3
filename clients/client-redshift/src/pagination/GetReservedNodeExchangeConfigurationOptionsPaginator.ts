// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetReservedNodeExchangeConfigurationOptionsCommand,
  GetReservedNodeExchangeConfigurationOptionsCommandInput,
  GetReservedNodeExchangeConfigurationOptionsCommandOutput,
} from "../commands/GetReservedNodeExchangeConfigurationOptionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetReservedNodeExchangeConfigurationOptions: (
  config: RedshiftPaginationConfiguration,
  input: GetReservedNodeExchangeConfigurationOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetReservedNodeExchangeConfigurationOptionsCommandOutput, NonNullable<GetReservedNodeExchangeConfigurationOptionsCommandOutput["ReservedNodeConfigurationOptionList"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  GetReservedNodeExchangeConfigurationOptionsCommandInput,
  GetReservedNodeExchangeConfigurationOptionsCommandOutput,
  NonNullable<GetReservedNodeExchangeConfigurationOptionsCommandOutput["ReservedNodeConfigurationOptionList"]>[number]
>(RedshiftClient, GetReservedNodeExchangeConfigurationOptionsCommand, "Marker", "Marker", "MaxRecords", "ReservedNodeConfigurationOptionList");
