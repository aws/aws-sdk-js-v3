// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCommitClient } from "../CodeCommitClient";
import {
  GetBlobDifferencesCommand,
  GetBlobDifferencesCommandInput,
  GetBlobDifferencesCommandOutput,
} from "../commands/GetBlobDifferencesCommand";
import type { CodeCommitPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetBlobDifferences: (
  config: CodeCommitPaginationConfiguration,
  input: GetBlobDifferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetBlobDifferencesCommandOutput, NonNullable<GetBlobDifferencesCommandOutput["hunks"]>[number]> = createPaginator<
  CodeCommitPaginationConfiguration,
  GetBlobDifferencesCommandInput,
  GetBlobDifferencesCommandOutput,
  NonNullable<GetBlobDifferencesCommandOutput["hunks"]>[number]
>(CodeCommitClient, GetBlobDifferencesCommand, "NextToken", "NextToken", "MaxResults", "hunks");
