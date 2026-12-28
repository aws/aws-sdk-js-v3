// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListParticipantReplicasCommand,
  ListParticipantReplicasCommandInput,
  ListParticipantReplicasCommandOutput,
} from "../commands/ListParticipantReplicasCommand";
import { IVSRealTimeClient } from "../IVSRealTimeClient";
import type { IVSRealTimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListParticipantReplicas: (
  config: IVSRealTimePaginationConfiguration,
  input: ListParticipantReplicasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListParticipantReplicasCommandOutput, NonNullable<ListParticipantReplicasCommandOutput["replicas"]>[number]> = createPaginator<
  IVSRealTimePaginationConfiguration,
  ListParticipantReplicasCommandInput,
  ListParticipantReplicasCommandOutput,
  NonNullable<ListParticipantReplicasCommandOutput["replicas"]>[number]
>(IVSRealTimeClient, ListParticipantReplicasCommand, "nextToken", "nextToken", "maxResults", "replicas");
