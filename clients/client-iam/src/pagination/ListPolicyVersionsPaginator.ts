// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyVersionsCommand,
  ListPolicyVersionsCommandInput,
  ListPolicyVersionsCommandOutput,
} from "../commands/ListPolicyVersionsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyVersions: (
  config: IAMPaginationConfiguration,
  input: ListPolicyVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyVersionsCommandOutput, NonNullable<ListPolicyVersionsCommandOutput["Versions"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListPolicyVersionsCommandInput,
  ListPolicyVersionsCommandOutput,
  NonNullable<ListPolicyVersionsCommandOutput["Versions"]>[number]
>(IAMClient, ListPolicyVersionsCommand, "Marker", "Marker", "MaxItems", "Versions");
