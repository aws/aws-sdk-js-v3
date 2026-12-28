// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionsCommand,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
} from "../commands/ListConnectionsCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnections: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionsCommandOutput, NonNullable<ListConnectionsCommandOutput["ConnectionSummaries"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListConnectionsCommandInput,
  ListConnectionsCommandOutput,
  NonNullable<ListConnectionsCommandOutput["ConnectionSummaries"]>[number]
>(PartnerCentralAccountClient, ListConnectionsCommand, "NextToken", "NextToken", "MaxResults", "ConnectionSummaries");
