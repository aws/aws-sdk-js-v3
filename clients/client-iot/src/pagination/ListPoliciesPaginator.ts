// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPoliciesCommand,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
} from "../commands/ListPoliciesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicies: (
  config: IoTPaginationConfiguration,
  input: ListPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
  NonNullable<ListPoliciesCommandOutput["policies"]>[number]
>(IoTClient, ListPoliciesCommand, "marker", "nextMarker", "pageSize", "policies");
