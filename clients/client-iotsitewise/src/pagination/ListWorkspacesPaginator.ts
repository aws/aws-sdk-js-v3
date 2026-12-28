// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspacesCommand,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
} from "../commands/ListWorkspacesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaces: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaceSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
  NonNullable<ListWorkspacesCommandOutput["workspaceSummaries"]>[number]
>(IoTSiteWiseClient, ListWorkspacesCommand, "nextToken", "nextToken", "maxResults", "workspaceSummaries");
