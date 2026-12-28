// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPlatformApplicationsCommand,
  ListPlatformApplicationsCommandInput,
  ListPlatformApplicationsCommandOutput,
} from "../commands/ListPlatformApplicationsCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlatformApplications: (
  config: SNSPaginationConfiguration,
  input: ListPlatformApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlatformApplicationsCommandOutput, NonNullable<ListPlatformApplicationsCommandOutput["PlatformApplications"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListPlatformApplicationsCommandInput,
  ListPlatformApplicationsCommandOutput,
  NonNullable<ListPlatformApplicationsCommandOutput["PlatformApplications"]>[number]
>(SNSClient, ListPlatformApplicationsCommand, "NextToken", "NextToken", "", "PlatformApplications");
