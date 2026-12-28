// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicyGenerationAssetsCommand,
  ListPolicyGenerationAssetsCommandInput,
  ListPolicyGenerationAssetsCommandOutput,
} from "../commands/ListPolicyGenerationAssetsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyGenerationAssets: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicyGenerationAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyGenerationAssetsCommandOutput, NonNullable<ListPolicyGenerationAssetsCommandOutput["policyGenerationAssets"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicyGenerationAssetsCommandInput,
  ListPolicyGenerationAssetsCommandOutput,
  NonNullable<ListPolicyGenerationAssetsCommandOutput["policyGenerationAssets"]>[number]
>(BedrockAgentCoreControlClient, ListPolicyGenerationAssetsCommand, "nextToken", "nextToken", "maxResults", "policyGenerationAssets");
