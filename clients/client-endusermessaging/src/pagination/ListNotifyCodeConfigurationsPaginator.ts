// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotifyCodeConfigurationsCommand,
  ListNotifyCodeConfigurationsCommandInput,
  ListNotifyCodeConfigurationsCommandOutput,
} from "../commands/ListNotifyCodeConfigurationsCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotifyCodeConfigurations: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListNotifyCodeConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotifyCodeConfigurationsCommandOutput, NonNullable<ListNotifyCodeConfigurationsCommandOutput["notifyCodeConfigurations"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListNotifyCodeConfigurationsCommandInput,
  ListNotifyCodeConfigurationsCommandOutput,
  NonNullable<ListNotifyCodeConfigurationsCommandOutput["notifyCodeConfigurations"]>[number]
>(EndUserMessagingClient, ListNotifyCodeConfigurationsCommand, "nextToken", "nextToken", "maxResults", "notifyCodeConfigurations");
