// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListConsentPortalsCommand,
  ListConsentPortalsCommandInput,
  ListConsentPortalsCommandOutput,
} from "../commands/ListConsentPortalsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConsentPortals: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListConsentPortalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConsentPortalsCommandOutput, NonNullable<ListConsentPortalsCommandOutput["consentPortals"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListConsentPortalsCommandInput,
  ListConsentPortalsCommandOutput,
  NonNullable<ListConsentPortalsCommandOutput["consentPortals"]>[number]
>(BedrockAgentCoreControlClient, ListConsentPortalsCommand, "nextToken", "nextToken", "maxResults", "consentPortals");
