// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAgreementRequestApprovalPlansCommand,
  GetAgreementRequestApprovalPlansCommandInput,
  GetAgreementRequestApprovalPlansCommandOutput,
} from "../commands/GetAgreementRequestApprovalPlansCommand";
import { MarketplaceAgreementClient } from "../MarketplaceAgreementClient";
import type { MarketplaceAgreementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAgreementRequestApprovalPlans: (
  config: MarketplaceAgreementPaginationConfiguration,
  input: GetAgreementRequestApprovalPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAgreementRequestApprovalPlansCommandOutput, NonNullable<GetAgreementRequestApprovalPlansCommandOutput["items"]>[number]> = createPaginator<
  MarketplaceAgreementPaginationConfiguration,
  GetAgreementRequestApprovalPlansCommandInput,
  GetAgreementRequestApprovalPlansCommandOutput,
  NonNullable<GetAgreementRequestApprovalPlansCommandOutput["items"]>[number]
>(MarketplaceAgreementClient, GetAgreementRequestApprovalPlansCommand, "nextToken", "nextToken", "maxResults", "items");
