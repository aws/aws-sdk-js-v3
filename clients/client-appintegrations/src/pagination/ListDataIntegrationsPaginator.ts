// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppIntegrationsClient } from "../AppIntegrationsClient";
import {
  ListDataIntegrationsCommand,
  ListDataIntegrationsCommandInput,
  ListDataIntegrationsCommandOutput,
} from "../commands/ListDataIntegrationsCommand";
import type { AppIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataIntegrations: (
  config: AppIntegrationsPaginationConfiguration,
  input: ListDataIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataIntegrationsCommandOutput, NonNullable<ListDataIntegrationsCommandOutput["DataIntegrations"]>[number]> = createPaginator<
  AppIntegrationsPaginationConfiguration,
  ListDataIntegrationsCommandInput,
  ListDataIntegrationsCommandOutput,
  NonNullable<ListDataIntegrationsCommandOutput["DataIntegrations"]>[number]
>(AppIntegrationsClient, ListDataIntegrationsCommand, "NextToken", "NextToken", "MaxResults", "DataIntegrations");
