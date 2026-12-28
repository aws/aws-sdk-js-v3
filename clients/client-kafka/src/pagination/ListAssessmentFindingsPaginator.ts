// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssessmentFindingsCommand,
  ListAssessmentFindingsCommandInput,
  ListAssessmentFindingsCommandOutput,
} from "../commands/ListAssessmentFindingsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessmentFindings: (
  config: KafkaPaginationConfiguration,
  input: ListAssessmentFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentFindingsCommandOutput, NonNullable<ListAssessmentFindingsCommandOutput["Findings"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListAssessmentFindingsCommandInput,
  ListAssessmentFindingsCommandOutput,
  NonNullable<ListAssessmentFindingsCommandOutput["Findings"]>[number]
>(KafkaClient, ListAssessmentFindingsCommand, "NextToken", "NextToken", "MaxResults", "Findings");
