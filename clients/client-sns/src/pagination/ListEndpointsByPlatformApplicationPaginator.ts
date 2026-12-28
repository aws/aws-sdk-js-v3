// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointsByPlatformApplicationCommand,
  ListEndpointsByPlatformApplicationCommandInput,
  ListEndpointsByPlatformApplicationCommandOutput,
} from "../commands/ListEndpointsByPlatformApplicationCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpointsByPlatformApplication: (
  config: SNSPaginationConfiguration,
  input: ListEndpointsByPlatformApplicationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointsByPlatformApplicationCommandOutput, NonNullable<ListEndpointsByPlatformApplicationCommandOutput["Endpoints"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListEndpointsByPlatformApplicationCommandInput,
  ListEndpointsByPlatformApplicationCommandOutput,
  NonNullable<ListEndpointsByPlatformApplicationCommandOutput["Endpoints"]>[number]
>(SNSClient, ListEndpointsByPlatformApplicationCommand, "NextToken", "NextToken", "", "Endpoints");
