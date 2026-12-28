// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlowAssociationsCommand,
  ListFlowAssociationsCommandInput,
  ListFlowAssociationsCommandOutput,
} from "../commands/ListFlowAssociationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowAssociations: (
  config: ConnectPaginationConfiguration,
  input: ListFlowAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowAssociationsCommandOutput, NonNullable<ListFlowAssociationsCommandOutput["FlowAssociationSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListFlowAssociationsCommandInput,
  ListFlowAssociationsCommandOutput,
  NonNullable<ListFlowAssociationsCommandOutput["FlowAssociationSummaryList"]>[number]
>(ConnectClient, ListFlowAssociationsCommand, "NextToken", "NextToken", "MaxResults", "FlowAssociationSummaryList");
