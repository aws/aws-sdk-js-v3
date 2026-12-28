// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListPrivacyBudgetTemplatesCommand,
  ListPrivacyBudgetTemplatesCommandInput,
  ListPrivacyBudgetTemplatesCommandOutput,
} from "../commands/ListPrivacyBudgetTemplatesCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrivacyBudgetTemplates: (
  config: CleanRoomsPaginationConfiguration,
  input: ListPrivacyBudgetTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrivacyBudgetTemplatesCommandOutput, NonNullable<ListPrivacyBudgetTemplatesCommandOutput["privacyBudgetTemplateSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListPrivacyBudgetTemplatesCommandInput,
  ListPrivacyBudgetTemplatesCommandOutput,
  NonNullable<ListPrivacyBudgetTemplatesCommandOutput["privacyBudgetTemplateSummaries"]>[number]
>(CleanRoomsClient, ListPrivacyBudgetTemplatesCommand, "nextToken", "nextToken", "maxResults", "privacyBudgetTemplateSummaries");
