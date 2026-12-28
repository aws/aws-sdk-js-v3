// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListFindingsV2Command,
  ListFindingsV2CommandInput,
  ListFindingsV2CommandOutput,
} from "../commands/ListFindingsV2Command";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindingsV2: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListFindingsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsV2CommandOutput, NonNullable<ListFindingsV2CommandOutput["findings"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListFindingsV2CommandInput,
  ListFindingsV2CommandOutput,
  NonNullable<ListFindingsV2CommandOutput["findings"]>[number]
>(AccessAnalyzerClient, ListFindingsV2Command, "nextToken", "nextToken", "maxResults", "findings");
