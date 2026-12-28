// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSbomValidationResultsCommand,
  ListSbomValidationResultsCommandInput,
  ListSbomValidationResultsCommandOutput,
} from "../commands/ListSbomValidationResultsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSbomValidationResults: (
  config: IoTPaginationConfiguration,
  input: ListSbomValidationResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSbomValidationResultsCommandOutput, NonNullable<ListSbomValidationResultsCommandOutput["validationResultSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListSbomValidationResultsCommandInput,
  ListSbomValidationResultsCommandOutput,
  NonNullable<ListSbomValidationResultsCommandOutput["validationResultSummaries"]>[number]
>(IoTClient, ListSbomValidationResultsCommand, "nextToken", "nextToken", "maxResults", "validationResultSummaries");
