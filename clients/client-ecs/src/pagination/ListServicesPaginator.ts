// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicesCommand,
  ListServicesCommandInput,
  ListServicesCommandOutput,
} from "../commands/ListServicesCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServices: (
  config: ECSPaginationConfiguration,
  input: ListServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["serviceArns"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListServicesCommandInput,
  ListServicesCommandOutput,
  NonNullable<ListServicesCommandOutput["serviceArns"]>[number]
>(ECSClient, ListServicesCommand, "nextToken", "nextToken", "maxResults", "serviceArns");
