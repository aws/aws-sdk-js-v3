// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudWatchAlarmTemplatesCommand,
  ListCloudWatchAlarmTemplatesCommandInput,
  ListCloudWatchAlarmTemplatesCommandOutput,
} from "../commands/ListCloudWatchAlarmTemplatesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudWatchAlarmTemplates: (
  config: MediaLivePaginationConfiguration,
  input: ListCloudWatchAlarmTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudWatchAlarmTemplatesCommandOutput, NonNullable<ListCloudWatchAlarmTemplatesCommandOutput["CloudWatchAlarmTemplates"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListCloudWatchAlarmTemplatesCommandInput,
  ListCloudWatchAlarmTemplatesCommandOutput,
  NonNullable<ListCloudWatchAlarmTemplatesCommandOutput["CloudWatchAlarmTemplates"]>[number]
>(MediaLiveClient, ListCloudWatchAlarmTemplatesCommand, "NextToken", "NextToken", "MaxResults", "CloudWatchAlarmTemplates");
