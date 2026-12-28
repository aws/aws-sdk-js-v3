// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import { ListExportsCommand, ListExportsCommandInput, ListExportsCommandOutput } from "../commands/ListExportsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExports: (
  config: CloudFormationPaginationConfiguration,
  input: ListExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportsCommandOutput, NonNullable<ListExportsCommandOutput["Exports"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListExportsCommandInput,
  ListExportsCommandOutput,
  NonNullable<ListExportsCommandOutput["Exports"]>[number]
>(CloudFormationClient, ListExportsCommand, "NextToken", "NextToken", "", "Exports");
