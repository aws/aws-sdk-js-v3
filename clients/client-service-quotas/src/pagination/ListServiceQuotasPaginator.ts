// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceQuotasCommand,
  ListServiceQuotasCommandInput,
  ListServiceQuotasCommandOutput,
} from "../commands/ListServiceQuotasCommand";
import { ServiceQuotasClient } from "../ServiceQuotasClient";
import type { ServiceQuotasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceQuotas: (
  config: ServiceQuotasPaginationConfiguration,
  input: ListServiceQuotasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceQuotasCommandOutput, NonNullable<ListServiceQuotasCommandOutput["Quotas"]>[number]> = createPaginator<
  ServiceQuotasPaginationConfiguration,
  ListServiceQuotasCommandInput,
  ListServiceQuotasCommandOutput,
  NonNullable<ListServiceQuotasCommandOutput["Quotas"]>[number]
>(ServiceQuotasClient, ListServiceQuotasCommand, "NextToken", "NextToken", "MaxResults", "Quotas");
