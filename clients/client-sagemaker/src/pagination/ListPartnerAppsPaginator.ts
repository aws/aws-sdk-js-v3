// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPartnerAppsCommand,
  ListPartnerAppsCommandInput,
  ListPartnerAppsCommandOutput,
} from "../commands/ListPartnerAppsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPartnerApps: (
  config: SageMakerPaginationConfiguration,
  input: ListPartnerAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartnerAppsCommandOutput, NonNullable<ListPartnerAppsCommandOutput["Summaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPartnerAppsCommandInput,
  ListPartnerAppsCommandOutput,
  NonNullable<ListPartnerAppsCommandOutput["Summaries"]>[number]
>(SageMakerClient, ListPartnerAppsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
