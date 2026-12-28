// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScheduledAuditsCommand,
  ListScheduledAuditsCommandInput,
  ListScheduledAuditsCommandOutput,
} from "../commands/ListScheduledAuditsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduledAudits: (
  config: IoTPaginationConfiguration,
  input: ListScheduledAuditsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduledAuditsCommandOutput, NonNullable<ListScheduledAuditsCommandOutput["scheduledAudits"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListScheduledAuditsCommandInput,
  ListScheduledAuditsCommandOutput,
  NonNullable<ListScheduledAuditsCommandOutput["scheduledAudits"]>[number]
>(IoTClient, ListScheduledAuditsCommand, "nextToken", "nextToken", "maxResults", "scheduledAudits");
