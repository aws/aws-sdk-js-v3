// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContentAssociationsCommand,
  ListContentAssociationsCommandInput,
  ListContentAssociationsCommandOutput,
} from "../commands/ListContentAssociationsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContentAssociations: (
  config: QConnectPaginationConfiguration,
  input: ListContentAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContentAssociationsCommandOutput, NonNullable<ListContentAssociationsCommandOutput["contentAssociationSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListContentAssociationsCommandInput,
  ListContentAssociationsCommandOutput,
  NonNullable<ListContentAssociationsCommandOutput["contentAssociationSummaries"]>[number]
>(QConnectClient, ListContentAssociationsCommand, "nextToken", "nextToken", "maxResults", "contentAssociationSummaries");
