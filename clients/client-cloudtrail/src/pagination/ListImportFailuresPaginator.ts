// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import {
  ListImportFailuresCommand,
  ListImportFailuresCommandInput,
  ListImportFailuresCommandOutput,
} from "../commands/ListImportFailuresCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportFailures: (
  config: CloudTrailPaginationConfiguration,
  input: ListImportFailuresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportFailuresCommandOutput, NonNullable<ListImportFailuresCommandOutput["Failures"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListImportFailuresCommandInput,
  ListImportFailuresCommandOutput,
  NonNullable<ListImportFailuresCommandOutput["Failures"]>[number]
>(CloudTrailClient, ListImportFailuresCommand, "NextToken", "NextToken", "MaxResults", "Failures");
