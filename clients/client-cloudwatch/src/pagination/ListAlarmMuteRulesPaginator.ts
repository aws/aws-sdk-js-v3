// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchClient } from "../CloudWatchClient";
import {
  ListAlarmMuteRulesCommand,
  ListAlarmMuteRulesCommandInput,
  ListAlarmMuteRulesCommandOutput,
} from "../commands/ListAlarmMuteRulesCommand";
import type { CloudWatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAlarmMuteRules: (
  config: CloudWatchPaginationConfiguration,
  input: ListAlarmMuteRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAlarmMuteRulesCommandOutput, NonNullable<ListAlarmMuteRulesCommandOutput["AlarmMuteRuleSummaries"]>[number]> = createPaginator<
  CloudWatchPaginationConfiguration,
  ListAlarmMuteRulesCommandInput,
  ListAlarmMuteRulesCommandOutput,
  NonNullable<ListAlarmMuteRulesCommandOutput["AlarmMuteRuleSummaries"]>[number]
>(CloudWatchClient, ListAlarmMuteRulesCommand, "NextToken", "NextToken", "MaxRecords", "AlarmMuteRuleSummaries");
