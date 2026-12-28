// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationPrivacyBudgetsCommand,
  ListCollaborationPrivacyBudgetsCommandInput,
  ListCollaborationPrivacyBudgetsCommandOutput,
} from "../commands/ListCollaborationPrivacyBudgetsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationPrivacyBudgets: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationPrivacyBudgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationPrivacyBudgetsCommandOutput, NonNullable<ListCollaborationPrivacyBudgetsCommandOutput["collaborationPrivacyBudgetSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationPrivacyBudgetsCommandInput,
  ListCollaborationPrivacyBudgetsCommandOutput,
  NonNullable<ListCollaborationPrivacyBudgetsCommandOutput["collaborationPrivacyBudgetSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationPrivacyBudgetsCommand, "nextToken", "nextToken", "maxResults", "collaborationPrivacyBudgetSummaries");
