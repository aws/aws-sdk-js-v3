// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRequestedServiceQuotaChangeHistoryCommand,
  ListRequestedServiceQuotaChangeHistoryCommandInput,
  ListRequestedServiceQuotaChangeHistoryCommandOutput,
} from "../commands/ListRequestedServiceQuotaChangeHistoryCommand";
import { ServiceQuotasClient } from "../ServiceQuotasClient";
import type { ServiceQuotasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRequestedServiceQuotaChangeHistory: (
  config: ServiceQuotasPaginationConfiguration,
  input: ListRequestedServiceQuotaChangeHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRequestedServiceQuotaChangeHistoryCommandOutput, NonNullable<ListRequestedServiceQuotaChangeHistoryCommandOutput["RequestedQuotas"]>[number]> = createPaginator<
  ServiceQuotasPaginationConfiguration,
  ListRequestedServiceQuotaChangeHistoryCommandInput,
  ListRequestedServiceQuotaChangeHistoryCommandOutput,
  NonNullable<ListRequestedServiceQuotaChangeHistoryCommandOutput["RequestedQuotas"]>[number]
>(ServiceQuotasClient, ListRequestedServiceQuotaChangeHistoryCommand, "NextToken", "NextToken", "MaxResults", "RequestedQuotas");
