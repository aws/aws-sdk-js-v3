// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventBridgeRuleTemplatesCommand,
  ListEventBridgeRuleTemplatesCommandInput,
  ListEventBridgeRuleTemplatesCommandOutput,
} from "../commands/ListEventBridgeRuleTemplatesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventBridgeRuleTemplates: (
  config: MediaLivePaginationConfiguration,
  input: ListEventBridgeRuleTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventBridgeRuleTemplatesCommandOutput, NonNullable<ListEventBridgeRuleTemplatesCommandOutput["EventBridgeRuleTemplates"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListEventBridgeRuleTemplatesCommandInput,
  ListEventBridgeRuleTemplatesCommandOutput,
  NonNullable<ListEventBridgeRuleTemplatesCommandOutput["EventBridgeRuleTemplates"]>[number]
>(MediaLiveClient, ListEventBridgeRuleTemplatesCommand, "NextToken", "NextToken", "MaxResults", "EventBridgeRuleTemplates");
