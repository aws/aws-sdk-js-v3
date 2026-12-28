// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRequestedServiceQuotaChangeHistoryByQuotaCommand,
  ListRequestedServiceQuotaChangeHistoryByQuotaCommandInput,
  ListRequestedServiceQuotaChangeHistoryByQuotaCommandOutput,
} from "../commands/ListRequestedServiceQuotaChangeHistoryByQuotaCommand";
import { ServiceQuotasClient } from "../ServiceQuotasClient";
import type { ServiceQuotasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRequestedServiceQuotaChangeHistoryByQuota: (
  config: ServiceQuotasPaginationConfiguration,
  input: ListRequestedServiceQuotaChangeHistoryByQuotaCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRequestedServiceQuotaChangeHistoryByQuotaCommandOutput, NonNullable<ListRequestedServiceQuotaChangeHistoryByQuotaCommandOutput["RequestedQuotas"]>[number]> = createPaginator<
  ServiceQuotasPaginationConfiguration,
  ListRequestedServiceQuotaChangeHistoryByQuotaCommandInput,
  ListRequestedServiceQuotaChangeHistoryByQuotaCommandOutput,
  NonNullable<ListRequestedServiceQuotaChangeHistoryByQuotaCommandOutput["RequestedQuotas"]>[number]
>(ServiceQuotasClient, ListRequestedServiceQuotaChangeHistoryByQuotaCommand, "NextToken", "NextToken", "MaxResults", "RequestedQuotas");
