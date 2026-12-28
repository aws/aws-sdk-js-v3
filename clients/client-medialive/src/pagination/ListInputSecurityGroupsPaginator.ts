// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInputSecurityGroupsCommand,
  ListInputSecurityGroupsCommandInput,
  ListInputSecurityGroupsCommandOutput,
} from "../commands/ListInputSecurityGroupsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInputSecurityGroups: (
  config: MediaLivePaginationConfiguration,
  input: ListInputSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInputSecurityGroupsCommandOutput, NonNullable<ListInputSecurityGroupsCommandOutput["InputSecurityGroups"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListInputSecurityGroupsCommandInput,
  ListInputSecurityGroupsCommandOutput,
  NonNullable<ListInputSecurityGroupsCommandOutput["InputSecurityGroups"]>[number]
>(MediaLiveClient, ListInputSecurityGroupsCommand, "NextToken", "NextToken", "MaxResults", "InputSecurityGroups");
