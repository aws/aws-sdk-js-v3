// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodestarNotificationsClient } from "../CodestarNotificationsClient";
import { ListTargetsCommand, ListTargetsCommandInput, ListTargetsCommandOutput } from "../commands/ListTargetsCommand";
import type { CodestarNotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargets: (
  config: CodestarNotificationsPaginationConfiguration,
  input: ListTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetsCommandOutput, NonNullable<ListTargetsCommandOutput["Targets"]>[number]> = createPaginator<
  CodestarNotificationsPaginationConfiguration,
  ListTargetsCommandInput,
  ListTargetsCommandOutput,
  NonNullable<ListTargetsCommandOutput["Targets"]>[number]
>(CodestarNotificationsClient, ListTargetsCommand, "NextToken", "NextToken", "MaxResults", "Targets");
