// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkforcesCommand,
  ListWorkforcesCommandInput,
  ListWorkforcesCommandOutput,
} from "../commands/ListWorkforcesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkforces: (
  config: SageMakerPaginationConfiguration,
  input: ListWorkforcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkforcesCommandOutput, NonNullable<ListWorkforcesCommandOutput["Workforces"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListWorkforcesCommandInput,
  ListWorkforcesCommandOutput,
  NonNullable<ListWorkforcesCommandOutput["Workforces"]>[number]
>(SageMakerClient, ListWorkforcesCommand, "NextToken", "NextToken", "MaxResults", "Workforces");
