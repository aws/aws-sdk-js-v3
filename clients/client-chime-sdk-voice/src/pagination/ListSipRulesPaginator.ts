// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChimeSDKVoiceClient } from "../ChimeSDKVoiceClient";
import {
  ListSipRulesCommand,
  ListSipRulesCommandInput,
  ListSipRulesCommandOutput,
} from "../commands/ListSipRulesCommand";
import type { ChimeSDKVoicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSipRules: (
  config: ChimeSDKVoicePaginationConfiguration,
  input: ListSipRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSipRulesCommandOutput, NonNullable<ListSipRulesCommandOutput["SipRules"]>[number]> = createPaginator<
  ChimeSDKVoicePaginationConfiguration,
  ListSipRulesCommandInput,
  ListSipRulesCommandOutput,
  NonNullable<ListSipRulesCommandOutput["SipRules"]>[number]
>(ChimeSDKVoiceClient, ListSipRulesCommand, "NextToken", "NextToken", "MaxResults", "SipRules");
