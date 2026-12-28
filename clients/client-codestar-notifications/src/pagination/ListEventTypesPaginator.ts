// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodestarNotificationsClient } from "../CodestarNotificationsClient";
import {
  ListEventTypesCommand,
  ListEventTypesCommandInput,
  ListEventTypesCommandOutput,
} from "../commands/ListEventTypesCommand";
import type { CodestarNotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventTypes: (
  config: CodestarNotificationsPaginationConfiguration,
  input: ListEventTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventTypesCommandOutput, NonNullable<ListEventTypesCommandOutput["EventTypes"]>[number]> = createPaginator<
  CodestarNotificationsPaginationConfiguration,
  ListEventTypesCommandInput,
  ListEventTypesCommandOutput,
  NonNullable<ListEventTypesCommandOutput["EventTypes"]>[number]
>(CodestarNotificationsClient, ListEventTypesCommand, "NextToken", "NextToken", "MaxResults", "EventTypes");
