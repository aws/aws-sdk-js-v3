// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudWatchAlarmTemplateGroupsCommand,
  ListCloudWatchAlarmTemplateGroupsCommandInput,
  ListCloudWatchAlarmTemplateGroupsCommandOutput,
} from "../commands/ListCloudWatchAlarmTemplateGroupsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudWatchAlarmTemplateGroups: (
  config: MediaLivePaginationConfiguration,
  input: ListCloudWatchAlarmTemplateGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudWatchAlarmTemplateGroupsCommandOutput, NonNullable<ListCloudWatchAlarmTemplateGroupsCommandOutput["CloudWatchAlarmTemplateGroups"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListCloudWatchAlarmTemplateGroupsCommandInput,
  ListCloudWatchAlarmTemplateGroupsCommandOutput,
  NonNullable<ListCloudWatchAlarmTemplateGroupsCommandOutput["CloudWatchAlarmTemplateGroups"]>[number]
>(MediaLiveClient, ListCloudWatchAlarmTemplateGroupsCommand, "NextToken", "NextToken", "MaxResults", "CloudWatchAlarmTemplateGroups");
