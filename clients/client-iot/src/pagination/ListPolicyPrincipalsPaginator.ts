// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyPrincipalsCommand,
  ListPolicyPrincipalsCommandInput,
  ListPolicyPrincipalsCommandOutput,
} from "../commands/ListPolicyPrincipalsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyPrincipals: (
  config: IoTPaginationConfiguration,
  input: ListPolicyPrincipalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyPrincipalsCommandOutput, NonNullable<ListPolicyPrincipalsCommandOutput["principals"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPolicyPrincipalsCommandInput,
  ListPolicyPrincipalsCommandOutput,
  NonNullable<ListPolicyPrincipalsCommandOutput["principals"]>[number]
>(IoTClient, ListPolicyPrincipalsCommand, "marker", "nextMarker", "pageSize", "principals");
