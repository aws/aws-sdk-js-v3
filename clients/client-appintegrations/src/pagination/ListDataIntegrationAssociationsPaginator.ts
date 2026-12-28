// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppIntegrationsClient } from "../AppIntegrationsClient";
import {
  ListDataIntegrationAssociationsCommand,
  ListDataIntegrationAssociationsCommandInput,
  ListDataIntegrationAssociationsCommandOutput,
} from "../commands/ListDataIntegrationAssociationsCommand";
import type { AppIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataIntegrationAssociations: (
  config: AppIntegrationsPaginationConfiguration,
  input: ListDataIntegrationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataIntegrationAssociationsCommandOutput, NonNullable<ListDataIntegrationAssociationsCommandOutput["DataIntegrationAssociations"]>[number]> = createPaginator<
  AppIntegrationsPaginationConfiguration,
  ListDataIntegrationAssociationsCommandInput,
  ListDataIntegrationAssociationsCommandOutput,
  NonNullable<ListDataIntegrationAssociationsCommandOutput["DataIntegrationAssociations"]>[number]
>(AppIntegrationsClient, ListDataIntegrationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "DataIntegrationAssociations");
