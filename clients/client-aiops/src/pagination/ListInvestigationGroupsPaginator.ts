// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AIOpsClient } from "../AIOpsClient";
import {
  ListInvestigationGroupsCommand,
  ListInvestigationGroupsCommandInput,
  ListInvestigationGroupsCommandOutput,
} from "../commands/ListInvestigationGroupsCommand";
import type { AIOpsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvestigationGroups: (
  config: AIOpsPaginationConfiguration,
  input: ListInvestigationGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvestigationGroupsCommandOutput, NonNullable<ListInvestigationGroupsCommandOutput["investigationGroups"]>[number]> = createPaginator<
  AIOpsPaginationConfiguration,
  ListInvestigationGroupsCommandInput,
  ListInvestigationGroupsCommandOutput,
  NonNullable<ListInvestigationGroupsCommandOutput["investigationGroups"]>[number]
>(AIOpsClient, ListInvestigationGroupsCommand, "nextToken", "nextToken", "maxResults", "investigationGroups");
