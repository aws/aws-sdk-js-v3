// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import { ListImportsCommand, ListImportsCommandInput, ListImportsCommandOutput } from "../commands/ListImportsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImports: (
  config: CloudFormationPaginationConfiguration,
  input: ListImportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportsCommandOutput, NonNullable<ListImportsCommandOutput["Imports"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListImportsCommandInput,
  ListImportsCommandOutput,
  NonNullable<ListImportsCommandOutput["Imports"]>[number]
>(CloudFormationClient, ListImportsCommand, "NextToken", "NextToken", "", "Imports");
