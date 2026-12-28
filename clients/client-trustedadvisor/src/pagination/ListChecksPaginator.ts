// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListChecksCommand, ListChecksCommandInput, ListChecksCommandOutput } from "../commands/ListChecksCommand";
import { TrustedAdvisorClient } from "../TrustedAdvisorClient";
import type { TrustedAdvisorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChecks: (
  config: TrustedAdvisorPaginationConfiguration,
  input: ListChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChecksCommandOutput, NonNullable<ListChecksCommandOutput["checkSummaries"]>[number]> = createPaginator<
  TrustedAdvisorPaginationConfiguration,
  ListChecksCommandInput,
  ListChecksCommandOutput,
  NonNullable<ListChecksCommandOutput["checkSummaries"]>[number]
>(TrustedAdvisorClient, ListChecksCommand, "nextToken", "nextToken", "maxResults", "checkSummaries");
