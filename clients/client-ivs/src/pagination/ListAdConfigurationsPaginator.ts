// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdConfigurationsCommand,
  ListAdConfigurationsCommandInput,
  ListAdConfigurationsCommandOutput,
} from "../commands/ListAdConfigurationsCommand";
import { IvsClient } from "../IvsClient";
import type { IvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdConfigurations: (
  config: IvsPaginationConfiguration,
  input: ListAdConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdConfigurationsCommandOutput, NonNullable<ListAdConfigurationsCommandOutput["adConfigurations"]>[number]> = createPaginator<
  IvsPaginationConfiguration,
  ListAdConfigurationsCommandInput,
  ListAdConfigurationsCommandOutput,
  NonNullable<ListAdConfigurationsCommandOutput["adConfigurations"]>[number]
>(IvsClient, ListAdConfigurationsCommand, "nextToken", "nextToken", "maxResults", "adConfigurations");
