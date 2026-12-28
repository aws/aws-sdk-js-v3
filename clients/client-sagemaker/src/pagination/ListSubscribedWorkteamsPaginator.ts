// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscribedWorkteamsCommand,
  ListSubscribedWorkteamsCommandInput,
  ListSubscribedWorkteamsCommandOutput,
} from "../commands/ListSubscribedWorkteamsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscribedWorkteams: (
  config: SageMakerPaginationConfiguration,
  input: ListSubscribedWorkteamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscribedWorkteamsCommandOutput, NonNullable<ListSubscribedWorkteamsCommandOutput["SubscribedWorkteams"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListSubscribedWorkteamsCommandInput,
  ListSubscribedWorkteamsCommandOutput,
  NonNullable<ListSubscribedWorkteamsCommandOutput["SubscribedWorkteams"]>[number]
>(SageMakerClient, ListSubscribedWorkteamsCommand, "NextToken", "NextToken", "MaxResults", "SubscribedWorkteams");
