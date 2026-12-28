// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProfilesCommand,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
} from "../commands/ListProfilesCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfiles: (
  config: TransferPaginationConfiguration,
  input: ListProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["Profiles"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
  NonNullable<ListProfilesCommandOutput["Profiles"]>[number]
>(TransferClient, ListProfilesCommand, "NextToken", "NextToken", "MaxResults", "Profiles");
