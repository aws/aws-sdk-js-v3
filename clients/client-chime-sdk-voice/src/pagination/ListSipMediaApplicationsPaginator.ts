// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChimeSDKVoiceClient } from "../ChimeSDKVoiceClient";
import {
  ListSipMediaApplicationsCommand,
  ListSipMediaApplicationsCommandInput,
  ListSipMediaApplicationsCommandOutput,
} from "../commands/ListSipMediaApplicationsCommand";
import type { ChimeSDKVoicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSipMediaApplications: (
  config: ChimeSDKVoicePaginationConfiguration,
  input: ListSipMediaApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSipMediaApplicationsCommandOutput, NonNullable<ListSipMediaApplicationsCommandOutput["SipMediaApplications"]>[number]> = createPaginator<
  ChimeSDKVoicePaginationConfiguration,
  ListSipMediaApplicationsCommandInput,
  ListSipMediaApplicationsCommandOutput,
  NonNullable<ListSipMediaApplicationsCommandOutput["SipMediaApplications"]>[number]
>(ChimeSDKVoiceClient, ListSipMediaApplicationsCommand, "NextToken", "NextToken", "MaxResults", "SipMediaApplications");
