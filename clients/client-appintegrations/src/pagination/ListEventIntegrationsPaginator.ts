// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppIntegrationsClient } from "../AppIntegrationsClient";
import {
  ListEventIntegrationsCommand,
  ListEventIntegrationsCommandInput,
  ListEventIntegrationsCommandOutput,
} from "../commands/ListEventIntegrationsCommand";
import type { AppIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventIntegrations: (
  config: AppIntegrationsPaginationConfiguration,
  input: ListEventIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventIntegrationsCommandOutput, NonNullable<ListEventIntegrationsCommandOutput["EventIntegrations"]>[number]> = createPaginator<
  AppIntegrationsPaginationConfiguration,
  ListEventIntegrationsCommandInput,
  ListEventIntegrationsCommandOutput,
  NonNullable<ListEventIntegrationsCommandOutput["EventIntegrations"]>[number]
>(AppIntegrationsClient, ListEventIntegrationsCommand, "NextToken", "NextToken", "MaxResults", "EventIntegrations");
