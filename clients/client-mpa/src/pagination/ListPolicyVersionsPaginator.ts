// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyVersionsCommand,
  ListPolicyVersionsCommandInput,
  ListPolicyVersionsCommandOutput,
} from "../commands/ListPolicyVersionsCommand";
import { MPAClient } from "../MPAClient";
import type { MPAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyVersions: (
  config: MPAPaginationConfiguration,
  input: ListPolicyVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyVersionsCommandOutput, NonNullable<ListPolicyVersionsCommandOutput["PolicyVersions"]>[number]> = createPaginator<
  MPAPaginationConfiguration,
  ListPolicyVersionsCommandInput,
  ListPolicyVersionsCommandOutput,
  NonNullable<ListPolicyVersionsCommandOutput["PolicyVersions"]>[number]
>(MPAClient, ListPolicyVersionsCommand, "NextToken", "NextToken", "MaxResults", "PolicyVersions");
