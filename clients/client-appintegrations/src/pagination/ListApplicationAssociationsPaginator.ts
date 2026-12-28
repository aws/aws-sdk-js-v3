// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppIntegrationsClient } from "../AppIntegrationsClient";
import {
  ListApplicationAssociationsCommand,
  ListApplicationAssociationsCommandInput,
  ListApplicationAssociationsCommandOutput,
} from "../commands/ListApplicationAssociationsCommand";
import type { AppIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationAssociations: (
  config: AppIntegrationsPaginationConfiguration,
  input: ListApplicationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationAssociationsCommandOutput, NonNullable<ListApplicationAssociationsCommandOutput["ApplicationAssociations"]>[number]> = createPaginator<
  AppIntegrationsPaginationConfiguration,
  ListApplicationAssociationsCommandInput,
  ListApplicationAssociationsCommandOutput,
  NonNullable<ListApplicationAssociationsCommandOutput["ApplicationAssociations"]>[number]
>(AppIntegrationsClient, ListApplicationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ApplicationAssociations");
