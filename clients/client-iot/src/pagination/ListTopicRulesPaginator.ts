// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTopicRulesCommand,
  ListTopicRulesCommandInput,
  ListTopicRulesCommandOutput,
} from "../commands/ListTopicRulesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTopicRules: (
  config: IoTPaginationConfiguration,
  input: ListTopicRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTopicRulesCommandOutput, NonNullable<ListTopicRulesCommandOutput["rules"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListTopicRulesCommandInput,
  ListTopicRulesCommandOutput,
  NonNullable<ListTopicRulesCommandOutput["rules"]>[number]
>(IoTClient, ListTopicRulesCommand, "nextToken", "nextToken", "maxResults", "rules");
