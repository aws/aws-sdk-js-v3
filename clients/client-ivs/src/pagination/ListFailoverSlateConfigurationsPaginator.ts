// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFailoverSlateConfigurationsCommand,
  ListFailoverSlateConfigurationsCommandInput,
  ListFailoverSlateConfigurationsCommandOutput,
} from "../commands/ListFailoverSlateConfigurationsCommand";
import { IvsClient } from "../IvsClient";
import type { IvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFailoverSlateConfigurations: (
  config: IvsPaginationConfiguration,
  input: ListFailoverSlateConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFailoverSlateConfigurationsCommandOutput, NonNullable<ListFailoverSlateConfigurationsCommandOutput["failoverSlateConfigurations"]>[number]> = createPaginator<
  IvsPaginationConfiguration,
  ListFailoverSlateConfigurationsCommandInput,
  ListFailoverSlateConfigurationsCommandOutput,
  NonNullable<ListFailoverSlateConfigurationsCommandOutput["failoverSlateConfigurations"]>[number]
>(IvsClient, ListFailoverSlateConfigurationsCommand, "nextToken", "nextToken", "maxResults", "failoverSlateConfigurations");
