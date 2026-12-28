// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetChatControlsConfigurationCommand,
  GetChatControlsConfigurationCommandInput,
  GetChatControlsConfigurationCommandOutput,
} from "../commands/GetChatControlsConfigurationCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetChatControlsConfiguration: (
  config: QBusinessPaginationConfiguration,
  input: GetChatControlsConfigurationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetChatControlsConfigurationCommandOutput, NonNullable<GetChatControlsConfigurationCommandOutput["topicConfigurations"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  GetChatControlsConfigurationCommandInput,
  GetChatControlsConfigurationCommandOutput,
  NonNullable<GetChatControlsConfigurationCommandOutput["topicConfigurations"]>[number]
>(QBusinessClient, GetChatControlsConfigurationCommand, "nextToken", "nextToken", "maxResults", "topicConfigurations");
