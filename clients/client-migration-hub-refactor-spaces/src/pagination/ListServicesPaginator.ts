// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicesCommand,
  ListServicesCommandInput,
  ListServicesCommandOutput,
} from "../commands/ListServicesCommand";
import { MigrationHubRefactorSpacesClient } from "../MigrationHubRefactorSpacesClient";
import type { MigrationHubRefactorSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServices: (
  config: MigrationHubRefactorSpacesPaginationConfiguration,
  input: ListServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["ServiceSummaryList"]>[number]> = createPaginator<
  MigrationHubRefactorSpacesPaginationConfiguration,
  ListServicesCommandInput,
  ListServicesCommandOutput,
  NonNullable<ListServicesCommandOutput["ServiceSummaryList"]>[number]
>(MigrationHubRefactorSpacesClient, ListServicesCommand, "NextToken", "NextToken", "MaxResults", "ServiceSummaryList");
