// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSpeakersCommand,
  ListSpeakersCommandInput,
  ListSpeakersCommandOutput,
} from "../commands/ListSpeakersCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpeakers: (
  config: VoiceIDPaginationConfiguration,
  input: ListSpeakersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpeakersCommandOutput, NonNullable<ListSpeakersCommandOutput["SpeakerSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListSpeakersCommandInput,
  ListSpeakersCommandOutput,
  NonNullable<ListSpeakersCommandOutput["SpeakerSummaries"]>[number]
>(VoiceIDClient, ListSpeakersCommand, "NextToken", "NextToken", "MaxResults", "SpeakerSummaries");
