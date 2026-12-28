// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCaseEditsCommand,
  ListCaseEditsCommandInput,
  ListCaseEditsCommandOutput,
} from "../commands/ListCaseEditsCommand";
import { SecurityIRClient } from "../SecurityIRClient";
import type { SecurityIRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCaseEdits: (
  config: SecurityIRPaginationConfiguration,
  input: ListCaseEditsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCaseEditsCommandOutput, NonNullable<ListCaseEditsCommandOutput["items"]>[number]> = createPaginator<
  SecurityIRPaginationConfiguration,
  ListCaseEditsCommandInput,
  ListCaseEditsCommandOutput,
  NonNullable<ListCaseEditsCommandOutput["items"]>[number]
>(SecurityIRClient, ListCaseEditsCommand, "nextToken", "nextToken", "maxResults", "items");
