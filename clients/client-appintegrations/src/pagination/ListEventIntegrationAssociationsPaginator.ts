// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppIntegrationsClient } from "../AppIntegrationsClient";
import {
  ListEventIntegrationAssociationsCommand,
  ListEventIntegrationAssociationsCommandInput,
  ListEventIntegrationAssociationsCommandOutput,
} from "../commands/ListEventIntegrationAssociationsCommand";
import type { AppIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventIntegrationAssociations: (
  config: AppIntegrationsPaginationConfiguration,
  input: ListEventIntegrationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventIntegrationAssociationsCommandOutput, NonNullable<ListEventIntegrationAssociationsCommandOutput["EventIntegrationAssociations"]>[number]> = createPaginator<
  AppIntegrationsPaginationConfiguration,
  ListEventIntegrationAssociationsCommandInput,
  ListEventIntegrationAssociationsCommandOutput,
  NonNullable<ListEventIntegrationAssociationsCommandOutput["EventIntegrationAssociations"]>[number]
>(AppIntegrationsClient, ListEventIntegrationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "EventIntegrationAssociations");
