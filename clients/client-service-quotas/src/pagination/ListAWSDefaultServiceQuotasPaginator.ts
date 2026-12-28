// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAWSDefaultServiceQuotasCommand,
  ListAWSDefaultServiceQuotasCommandInput,
  ListAWSDefaultServiceQuotasCommandOutput,
} from "../commands/ListAWSDefaultServiceQuotasCommand";
import { ServiceQuotasClient } from "../ServiceQuotasClient";
import type { ServiceQuotasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAWSDefaultServiceQuotas: (
  config: ServiceQuotasPaginationConfiguration,
  input: ListAWSDefaultServiceQuotasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAWSDefaultServiceQuotasCommandOutput, NonNullable<ListAWSDefaultServiceQuotasCommandOutput["Quotas"]>[number]> = createPaginator<
  ServiceQuotasPaginationConfiguration,
  ListAWSDefaultServiceQuotasCommandInput,
  ListAWSDefaultServiceQuotasCommandOutput,
  NonNullable<ListAWSDefaultServiceQuotasCommandOutput["Quotas"]>[number]
>(ServiceQuotasClient, ListAWSDefaultServiceQuotasCommand, "NextToken", "NextToken", "MaxResults", "Quotas");
