// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExtractionDefinitionsCommand,
  ListExtractionDefinitionsCommandInput,
  ListExtractionDefinitionsCommandOutput,
} from "../commands/ListExtractionDefinitionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtractionDefinitions: (
  config: ConnectPaginationConfiguration,
  input: ListExtractionDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtractionDefinitionsCommandOutput, NonNullable<ListExtractionDefinitionsCommandOutput["ExtractionDefinitionSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListExtractionDefinitionsCommandInput,
  ListExtractionDefinitionsCommandOutput,
  NonNullable<ListExtractionDefinitionsCommandOutput["ExtractionDefinitionSummaryList"]>[number]
>(ConnectClient, ListExtractionDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "ExtractionDefinitionSummaryList");
