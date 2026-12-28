// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetsForPolicyCommand,
  ListTargetsForPolicyCommandInput,
  ListTargetsForPolicyCommandOutput,
} from "../commands/ListTargetsForPolicyCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetsForPolicy: (
  config: IoTPaginationConfiguration,
  input: ListTargetsForPolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetsForPolicyCommandOutput, NonNullable<ListTargetsForPolicyCommandOutput["targets"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListTargetsForPolicyCommandInput,
  ListTargetsForPolicyCommandOutput,
  NonNullable<ListTargetsForPolicyCommandOutput["targets"]>[number]
>(IoTClient, ListTargetsForPolicyCommand, "marker", "nextMarker", "pageSize", "targets");
