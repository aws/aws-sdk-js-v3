// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementApprovalsCommand,
  ListAgreementApprovalsCommandInput,
  ListAgreementApprovalsCommandOutput,
} from "../commands/ListAgreementApprovalsCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementApprovals: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: ListAgreementApprovalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementApprovalsCommandOutput, NonNullable<ListAgreementApprovalsCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  ListAgreementApprovalsCommandInput,
  ListAgreementApprovalsCommandOutput,
  NonNullable<ListAgreementApprovalsCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, ListAgreementApprovalsCommand, "nextToken", "nextToken", "maxResults", "items");
