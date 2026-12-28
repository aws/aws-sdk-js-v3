// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrincipalPoliciesCommand,
  ListPrincipalPoliciesCommandInput,
  ListPrincipalPoliciesCommandOutput,
} from "../commands/ListPrincipalPoliciesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrincipalPolicies: (
  config: IoTPaginationConfiguration,
  input: ListPrincipalPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrincipalPoliciesCommandOutput, NonNullable<ListPrincipalPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPrincipalPoliciesCommandInput,
  ListPrincipalPoliciesCommandOutput,
  NonNullable<ListPrincipalPoliciesCommandOutput["policies"]>[number]
>(IoTClient, ListPrincipalPoliciesCommand, "marker", "nextMarker", "pageSize", "policies");
