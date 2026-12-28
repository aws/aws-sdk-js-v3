// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationalUnitsCommand,
  ListOrganizationalUnitsCommandInput,
  ListOrganizationalUnitsCommandOutput,
} from "../commands/ListOrganizationalUnitsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationalUnits: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListOrganizationalUnitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationalUnitsCommandOutput, NonNullable<ListOrganizationalUnitsCommandOutput["organizationalUnits"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListOrganizationalUnitsCommandInput,
  ListOrganizationalUnitsCommandOutput,
  NonNullable<ListOrganizationalUnitsCommandOutput["organizationalUnits"]>[number]
>(ComputeOptimizerAutomationClient, ListOrganizationalUnitsCommand, "nextToken", "nextToken", "maxResults", "organizationalUnits");
