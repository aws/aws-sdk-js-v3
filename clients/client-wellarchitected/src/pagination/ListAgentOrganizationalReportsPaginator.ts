// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentOrganizationalReportsCommand,
  ListAgentOrganizationalReportsCommandInput,
  ListAgentOrganizationalReportsCommandOutput,
} from "../commands/ListAgentOrganizationalReportsCommand";
import { WellArchitectedClient } from "../WellArchitectedClient";
import type { WellArchitectedPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentOrganizationalReports: (
  config: WellArchitectedPaginationConfiguration,
  input: ListAgentOrganizationalReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentOrganizationalReportsCommandOutput, NonNullable<ListAgentOrganizationalReportsCommandOutput["items"]>[number]> = createPaginator<
  WellArchitectedPaginationConfiguration,
  ListAgentOrganizationalReportsCommandInput,
  ListAgentOrganizationalReportsCommandOutput,
  NonNullable<ListAgentOrganizationalReportsCommandOutput["items"]>[number]
>(WellArchitectedClient, ListAgentOrganizationalReportsCommand, "nextToken", "nextToken", "maxResults", "items");
