// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMlflowTrackingServersCommand,
  ListMlflowTrackingServersCommandInput,
  ListMlflowTrackingServersCommandOutput,
} from "../commands/ListMlflowTrackingServersCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMlflowTrackingServers: (
  config: SageMakerPaginationConfiguration,
  input: ListMlflowTrackingServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMlflowTrackingServersCommandOutput, NonNullable<ListMlflowTrackingServersCommandOutput["TrackingServerSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListMlflowTrackingServersCommandInput,
  ListMlflowTrackingServersCommandOutput,
  NonNullable<ListMlflowTrackingServersCommandOutput["TrackingServerSummaries"]>[number]
>(SageMakerClient, ListMlflowTrackingServersCommand, "NextToken", "NextToken", "MaxResults", "TrackingServerSummaries");
