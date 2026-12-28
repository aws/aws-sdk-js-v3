// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationEnrollmentConfigurationsCommand,
  ListOrganizationEnrollmentConfigurationsCommandInput,
  ListOrganizationEnrollmentConfigurationsCommandOutput,
} from "../commands/ListOrganizationEnrollmentConfigurationsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationEnrollmentConfigurations: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListOrganizationEnrollmentConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationEnrollmentConfigurationsCommandOutput, NonNullable<ListOrganizationEnrollmentConfigurationsCommandOutput["organizationEnrollmentConfigurations"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListOrganizationEnrollmentConfigurationsCommandInput,
  ListOrganizationEnrollmentConfigurationsCommandOutput,
  NonNullable<ListOrganizationEnrollmentConfigurationsCommandOutput["organizationEnrollmentConfigurations"]>[number]
>(ComputeOptimizerAutomationClient, ListOrganizationEnrollmentConfigurationsCommand, "nextToken", "nextToken", "maxResults", "organizationEnrollmentConfigurations");
