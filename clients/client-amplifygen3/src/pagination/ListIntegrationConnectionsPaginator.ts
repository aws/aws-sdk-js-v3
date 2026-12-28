// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListIntegrationConnectionsCommand,
  ListIntegrationConnectionsCommandInput,
  ListIntegrationConnectionsCommandOutput,
} from "../commands/ListIntegrationConnectionsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrationConnections: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListIntegrationConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationConnectionsCommandOutput, NonNullable<ListIntegrationConnectionsCommandOutput["IntegrationConnections"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListIntegrationConnectionsCommandInput,
  ListIntegrationConnectionsCommandOutput,
  NonNullable<ListIntegrationConnectionsCommandOutput["IntegrationConnections"]>[number]
>(AmplifyGen3Client, ListIntegrationConnectionsCommand, "NextToken", "NextToken", "MaxResults", "IntegrationConnections");
