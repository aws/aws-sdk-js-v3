// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChatResponseConfigurationsCommand,
  ListChatResponseConfigurationsCommandInput,
  ListChatResponseConfigurationsCommandOutput,
} from "../commands/ListChatResponseConfigurationsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChatResponseConfigurations: (
  config: QBusinessPaginationConfiguration,
  input: ListChatResponseConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChatResponseConfigurationsCommandOutput, NonNullable<ListChatResponseConfigurationsCommandOutput["chatResponseConfigurations"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListChatResponseConfigurationsCommandInput,
  ListChatResponseConfigurationsCommandOutput,
  NonNullable<ListChatResponseConfigurationsCommandOutput["chatResponseConfigurations"]>[number]
>(QBusinessClient, ListChatResponseConfigurationsCommand, "nextToken", "nextToken", "maxResults", "chatResponseConfigurations");
