// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssessmentsCommand,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
} from "../commands/ListAssessmentsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessments: (
  config: KafkaPaginationConfiguration,
  input: ListAssessmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentsCommandOutput, NonNullable<ListAssessmentsCommandOutput["Assessments"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
  NonNullable<ListAssessmentsCommandOutput["Assessments"]>[number]
>(KafkaClient, ListAssessmentsCommand, "NextToken", "NextToken", "MaxResults", "Assessments");
