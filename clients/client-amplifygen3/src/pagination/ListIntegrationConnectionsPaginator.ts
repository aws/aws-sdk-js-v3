// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListIntegrationConnectionsCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListIntegrationConnectionsCommandInput,
  ListIntegrationConnectionsCommandOutput
>(AmplifyGen3Client, ListIntegrationConnectionsCommand, "NextToken", "NextToken", "MaxResults");
