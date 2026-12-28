// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementRequestsCommand,
  ListAgreementRequestsCommandInput,
  ListAgreementRequestsCommandOutput,
} from "../commands/ListAgreementRequestsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementRequests: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementRequestsCommandOutput, NonNullable<ListAgreementRequestsCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementRequestsCommandInput,
  ListAgreementRequestsCommandOutput,
  NonNullable<ListAgreementRequestsCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListAgreementRequestsCommand, "nextToken", "nextToken", "maxResults", "items");
