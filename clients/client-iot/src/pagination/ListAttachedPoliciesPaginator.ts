// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedPoliciesCommand,
  ListAttachedPoliciesCommandInput,
  ListAttachedPoliciesCommandOutput,
} from "../commands/ListAttachedPoliciesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedPolicies: (
  config: IoTPaginationConfiguration,
  input: ListAttachedPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedPoliciesCommandOutput, NonNullable<ListAttachedPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAttachedPoliciesCommandInput,
  ListAttachedPoliciesCommandOutput,
  NonNullable<ListAttachedPoliciesCommandOutput["policies"]>[number]
>(IoTClient, ListAttachedPoliciesCommand, "marker", "nextMarker", "pageSize", "policies");
