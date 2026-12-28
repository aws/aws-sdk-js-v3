// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationPrivacyBudgetTemplatesCommand,
  ListCollaborationPrivacyBudgetTemplatesCommandInput,
  ListCollaborationPrivacyBudgetTemplatesCommandOutput,
} from "../commands/ListCollaborationPrivacyBudgetTemplatesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationPrivacyBudgetTemplates: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationPrivacyBudgetTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationPrivacyBudgetTemplatesCommandOutput, NonNullable<ListCollaborationPrivacyBudgetTemplatesCommandOutput["collaborationPrivacyBudgetTemplateSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationPrivacyBudgetTemplatesCommandInput,
  ListCollaborationPrivacyBudgetTemplatesCommandOutput,
  NonNullable<ListCollaborationPrivacyBudgetTemplatesCommandOutput["collaborationPrivacyBudgetTemplateSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationPrivacyBudgetTemplatesCommand, "nextToken", "nextToken", "maxResults", "collaborationPrivacyBudgetTemplateSummaries");
