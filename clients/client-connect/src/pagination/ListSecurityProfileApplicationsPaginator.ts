// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfileApplicationsCommand,
  ListSecurityProfileApplicationsCommandInput,
  ListSecurityProfileApplicationsCommandOutput,
} from "../commands/ListSecurityProfileApplicationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfileApplications: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityProfileApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfileApplicationsCommandOutput, NonNullable<ListSecurityProfileApplicationsCommandOutput["Applications"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityProfileApplicationsCommandInput,
  ListSecurityProfileApplicationsCommandOutput,
  NonNullable<ListSecurityProfileApplicationsCommandOutput["Applications"]>[number]
>(ConnectClient, ListSecurityProfileApplicationsCommand, "NextToken", "NextToken", "MaxResults", "Applications");
