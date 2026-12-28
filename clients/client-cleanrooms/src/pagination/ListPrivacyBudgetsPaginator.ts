// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListPrivacyBudgetsCommand,
  ListPrivacyBudgetsCommandInput,
  ListPrivacyBudgetsCommandOutput,
} from "../commands/ListPrivacyBudgetsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrivacyBudgets: (
  config: CleanRoomsPaginationConfiguration,
  input: ListPrivacyBudgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrivacyBudgetsCommandOutput, NonNullable<ListPrivacyBudgetsCommandOutput["privacyBudgetSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListPrivacyBudgetsCommandInput,
  ListPrivacyBudgetsCommandOutput,
  NonNullable<ListPrivacyBudgetsCommandOutput["privacyBudgetSummaries"]>[number]
>(CleanRoomsClient, ListPrivacyBudgetsCommand, "nextToken", "nextToken", "maxResults", "privacyBudgetSummaries");
