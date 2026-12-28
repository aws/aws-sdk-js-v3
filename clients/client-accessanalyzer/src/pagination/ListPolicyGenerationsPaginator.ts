// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListPolicyGenerationsCommand,
  ListPolicyGenerationsCommandInput,
  ListPolicyGenerationsCommandOutput,
} from "../commands/ListPolicyGenerationsCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyGenerations: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListPolicyGenerationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyGenerationsCommandOutput, NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListPolicyGenerationsCommandInput,
  ListPolicyGenerationsCommandOutput,
  NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]
>(AccessAnalyzerClient, ListPolicyGenerationsCommand, "nextToken", "nextToken", "maxResults", "policyGenerations");
