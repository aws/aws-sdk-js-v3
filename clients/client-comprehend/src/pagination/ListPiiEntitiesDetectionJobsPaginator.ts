// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPiiEntitiesDetectionJobsCommand,
  ListPiiEntitiesDetectionJobsCommandInput,
  ListPiiEntitiesDetectionJobsCommandOutput,
} from "../commands/ListPiiEntitiesDetectionJobsCommand";
import { ComprehendClient } from "../ComprehendClient";
import type { ComprehendPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPiiEntitiesDetectionJobs: (
  config: ComprehendPaginationConfiguration,
  input: ListPiiEntitiesDetectionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPiiEntitiesDetectionJobsCommandOutput, NonNullable<ListPiiEntitiesDetectionJobsCommandOutput["PiiEntitiesDetectionJobPropertiesList"]>[number]> = createPaginator<
  ComprehendPaginationConfiguration,
  ListPiiEntitiesDetectionJobsCommandInput,
  ListPiiEntitiesDetectionJobsCommandOutput,
  NonNullable<ListPiiEntitiesDetectionJobsCommandOutput["PiiEntitiesDetectionJobPropertiesList"]>[number]
>(ComprehendClient, ListPiiEntitiesDetectionJobsCommand, "NextToken", "NextToken", "MaxResults", "PiiEntitiesDetectionJobPropertiesList");
