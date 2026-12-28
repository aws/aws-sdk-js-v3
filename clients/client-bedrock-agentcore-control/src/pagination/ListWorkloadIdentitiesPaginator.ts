// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListWorkloadIdentitiesCommand,
  ListWorkloadIdentitiesCommandInput,
  ListWorkloadIdentitiesCommandOutput,
} from "../commands/ListWorkloadIdentitiesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentities: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListWorkloadIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadIdentitiesCommandOutput, NonNullable<ListWorkloadIdentitiesCommandOutput["workloadIdentities"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListWorkloadIdentitiesCommandInput,
  ListWorkloadIdentitiesCommandOutput,
  NonNullable<ListWorkloadIdentitiesCommandOutput["workloadIdentities"]>[number]
>(BedrockAgentCoreControlClient, ListWorkloadIdentitiesCommand, "nextToken", "nextToken", "maxResults", "workloadIdentities");
