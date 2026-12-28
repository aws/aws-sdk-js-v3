// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserProfilesCommand,
  ListUserProfilesCommandInput,
  ListUserProfilesCommandOutput,
} from "../commands/ListUserProfilesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserProfiles: (
  config: SageMakerPaginationConfiguration,
  input: ListUserProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserProfilesCommandOutput, NonNullable<ListUserProfilesCommandOutput["UserProfiles"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListUserProfilesCommandInput,
  ListUserProfilesCommandOutput,
  NonNullable<ListUserProfilesCommandOutput["UserProfiles"]>[number]
>(SageMakerClient, ListUserProfilesCommand, "NextToken", "NextToken", "MaxResults", "UserProfiles");
