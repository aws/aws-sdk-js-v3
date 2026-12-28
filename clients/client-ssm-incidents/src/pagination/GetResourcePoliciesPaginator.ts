// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcePoliciesCommand,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
} from "../commands/GetResourcePoliciesCommand";
import { SSMIncidentsClient } from "../SSMIncidentsClient";
import type { SSMIncidentsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourcePolicies: (
  config: SSMIncidentsPaginationConfiguration,
  input: GetResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcePoliciesCommandOutput, NonNullable<GetResourcePoliciesCommandOutput["resourcePolicies"]>[number]> = createPaginator<
  SSMIncidentsPaginationConfiguration,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
  NonNullable<GetResourcePoliciesCommandOutput["resourcePolicies"]>[number]
>(SSMIncidentsClient, GetResourcePoliciesCommand, "nextToken", "nextToken", "maxResults", "resourcePolicies");
