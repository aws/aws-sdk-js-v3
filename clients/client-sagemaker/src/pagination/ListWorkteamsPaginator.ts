// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkteamsCommand,
  ListWorkteamsCommandInput,
  ListWorkteamsCommandOutput,
} from "../commands/ListWorkteamsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkteams: (
  config: SageMakerPaginationConfiguration,
  input: ListWorkteamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkteamsCommandOutput, NonNullable<ListWorkteamsCommandOutput["Workteams"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListWorkteamsCommandInput,
  ListWorkteamsCommandOutput,
  NonNullable<ListWorkteamsCommandOutput["Workteams"]>[number]
>(SageMakerClient, ListWorkteamsCommand, "NextToken", "NextToken", "MaxResults", "Workteams");
