// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFargateProfilesCommand,
  ListFargateProfilesCommandInput,
  ListFargateProfilesCommandOutput,
} from "../commands/ListFargateProfilesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFargateProfiles: (
  config: EKSPaginationConfiguration,
  input: ListFargateProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFargateProfilesCommandOutput, NonNullable<ListFargateProfilesCommandOutput["fargateProfileNames"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListFargateProfilesCommandInput,
  ListFargateProfilesCommandOutput,
  NonNullable<ListFargateProfilesCommandOutput["fargateProfileNames"]>[number]
>(EKSClient, ListFargateProfilesCommand, "nextToken", "nextToken", "maxResults", "fargateProfileNames");
