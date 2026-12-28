// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceQuotaIncreaseRequestsInTemplateCommand,
  ListServiceQuotaIncreaseRequestsInTemplateCommandInput,
  ListServiceQuotaIncreaseRequestsInTemplateCommandOutput,
} from "../commands/ListServiceQuotaIncreaseRequestsInTemplateCommand";
import { ServiceQuotasClient } from "../ServiceQuotasClient";
import type { ServiceQuotasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceQuotaIncreaseRequestsInTemplate: (
  config: ServiceQuotasPaginationConfiguration,
  input: ListServiceQuotaIncreaseRequestsInTemplateCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceQuotaIncreaseRequestsInTemplateCommandOutput, NonNullable<ListServiceQuotaIncreaseRequestsInTemplateCommandOutput["ServiceQuotaIncreaseRequestInTemplateList"]>[number]> = createPaginator<
  ServiceQuotasPaginationConfiguration,
  ListServiceQuotaIncreaseRequestsInTemplateCommandInput,
  ListServiceQuotaIncreaseRequestsInTemplateCommandOutput,
  NonNullable<ListServiceQuotaIncreaseRequestsInTemplateCommandOutput["ServiceQuotaIncreaseRequestInTemplateList"]>[number]
>(ServiceQuotasClient, ListServiceQuotaIncreaseRequestsInTemplateCommand, "NextToken", "NextToken", "MaxResults", "ServiceQuotaIncreaseRequestInTemplateList");
