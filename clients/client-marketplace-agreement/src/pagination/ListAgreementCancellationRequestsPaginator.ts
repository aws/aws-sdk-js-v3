// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementCancellationRequestsCommand,
  ListAgreementCancellationRequestsCommandInput,
  ListAgreementCancellationRequestsCommandOutput,
} from "../commands/ListAgreementCancellationRequestsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementCancellationRequests: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementCancellationRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementCancellationRequestsCommandOutput, NonNullable<ListAgreementCancellationRequestsCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementCancellationRequestsCommandInput,
  ListAgreementCancellationRequestsCommandOutput,
  NonNullable<ListAgreementCancellationRequestsCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListAgreementCancellationRequestsCommand, "nextToken", "nextToken", "maxResults", "items");
