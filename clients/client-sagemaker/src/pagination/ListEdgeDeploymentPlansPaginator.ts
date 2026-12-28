// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEdgeDeploymentPlansCommand,
  ListEdgeDeploymentPlansCommandInput,
  ListEdgeDeploymentPlansCommandOutput,
} from "../commands/ListEdgeDeploymentPlansCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEdgeDeploymentPlans: (
  config: SageMakerPaginationConfiguration,
  input: ListEdgeDeploymentPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEdgeDeploymentPlansCommandOutput, NonNullable<ListEdgeDeploymentPlansCommandOutput["EdgeDeploymentPlanSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListEdgeDeploymentPlansCommandInput,
  ListEdgeDeploymentPlansCommandOutput,
  NonNullable<ListEdgeDeploymentPlansCommandOutput["EdgeDeploymentPlanSummaries"]>[number]
>(SageMakerClient, ListEdgeDeploymentPlansCommand, "NextToken", "NextToken", "MaxResults", "EdgeDeploymentPlanSummaries");
