// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListInferenceProfilesCommand,
  ListInferenceProfilesCommandInput,
  ListInferenceProfilesCommandOutput,
} from "../commands/ListInferenceProfilesCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInferenceProfiles: (
  config: BedrockPaginationConfiguration,
  input: ListInferenceProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInferenceProfilesCommandOutput, NonNullable<ListInferenceProfilesCommandOutput["inferenceProfileSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListInferenceProfilesCommandInput,
  ListInferenceProfilesCommandOutput,
  NonNullable<ListInferenceProfilesCommandOutput["inferenceProfileSummaries"]>[number]
>(BedrockClient, ListInferenceProfilesCommand, "nextToken", "nextToken", "maxResults", "inferenceProfileSummaries");
