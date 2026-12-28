// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetAccountConfigurationsCommand,
  ListTargetAccountConfigurationsCommandInput,
  ListTargetAccountConfigurationsCommandOutput,
} from "../commands/ListTargetAccountConfigurationsCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetAccountConfigurations: (
  config: FisPaginationConfiguration,
  input: ListTargetAccountConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetAccountConfigurationsCommandOutput, NonNullable<ListTargetAccountConfigurationsCommandOutput["targetAccountConfigurations"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListTargetAccountConfigurationsCommandInput,
  ListTargetAccountConfigurationsCommandOutput,
  NonNullable<ListTargetAccountConfigurationsCommandOutput["targetAccountConfigurations"]>[number]
>(FisClient, ListTargetAccountConfigurationsCommand, "nextToken", "nextToken", "maxResults", "targetAccountConfigurations");
