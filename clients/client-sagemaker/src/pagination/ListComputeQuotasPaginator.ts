// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComputeQuotasCommand,
  ListComputeQuotasCommandInput,
  ListComputeQuotasCommandOutput,
} from "../commands/ListComputeQuotasCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComputeQuotas: (
  config: SageMakerPaginationConfiguration,
  input: ListComputeQuotasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputeQuotasCommandOutput, NonNullable<ListComputeQuotasCommandOutput["ComputeQuotaSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListComputeQuotasCommandInput,
  ListComputeQuotasCommandOutput,
  NonNullable<ListComputeQuotasCommandOutput["ComputeQuotaSummaries"]>[number]
>(SageMakerClient, ListComputeQuotasCommand, "NextToken", "NextToken", "MaxResults", "ComputeQuotaSummaries");
