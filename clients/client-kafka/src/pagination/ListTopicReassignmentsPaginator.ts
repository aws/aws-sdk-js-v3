// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTopicReassignmentsCommand,
  ListTopicReassignmentsCommandInput,
  ListTopicReassignmentsCommandOutput,
} from "../commands/ListTopicReassignmentsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTopicReassignments: (
  config: KafkaPaginationConfiguration,
  input: ListTopicReassignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTopicReassignmentsCommandOutput, NonNullable<ListTopicReassignmentsCommandOutput["Reassignments"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListTopicReassignmentsCommandInput,
  ListTopicReassignmentsCommandOutput,
  NonNullable<ListTopicReassignmentsCommandOutput["Reassignments"]>[number]
>(KafkaClient, ListTopicReassignmentsCommand, "NextToken", "NextToken", "MaxResults", "Reassignments");
