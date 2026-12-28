// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import { ListImportsCommand, ListImportsCommandInput, ListImportsCommandOutput } from "../commands/ListImportsCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImports: (
  config: CloudTrailPaginationConfiguration,
  input: ListImportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportsCommandOutput, NonNullable<ListImportsCommandOutput["Imports"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListImportsCommandInput,
  ListImportsCommandOutput,
  NonNullable<ListImportsCommandOutput["Imports"]>[number]
>(CloudTrailClient, ListImportsCommand, "NextToken", "NextToken", "MaxResults", "Imports");
