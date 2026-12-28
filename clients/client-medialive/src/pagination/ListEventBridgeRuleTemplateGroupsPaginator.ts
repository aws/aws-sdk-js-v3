// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventBridgeRuleTemplateGroupsCommand,
  ListEventBridgeRuleTemplateGroupsCommandInput,
  ListEventBridgeRuleTemplateGroupsCommandOutput,
} from "../commands/ListEventBridgeRuleTemplateGroupsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventBridgeRuleTemplateGroups: (
  config: MediaLivePaginationConfiguration,
  input: ListEventBridgeRuleTemplateGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventBridgeRuleTemplateGroupsCommandOutput, NonNullable<ListEventBridgeRuleTemplateGroupsCommandOutput["EventBridgeRuleTemplateGroups"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListEventBridgeRuleTemplateGroupsCommandInput,
  ListEventBridgeRuleTemplateGroupsCommandOutput,
  NonNullable<ListEventBridgeRuleTemplateGroupsCommandOutput["EventBridgeRuleTemplateGroups"]>[number]
>(MediaLiveClient, ListEventBridgeRuleTemplateGroupsCommand, "NextToken", "NextToken", "MaxResults", "EventBridgeRuleTemplateGroups");
