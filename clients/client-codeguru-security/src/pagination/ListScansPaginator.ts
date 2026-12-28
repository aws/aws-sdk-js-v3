// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeGuruSecurityClient } from "../CodeGuruSecurityClient";
import { ListScansCommand, ListScansCommandInput, ListScansCommandOutput } from "../commands/ListScansCommand";
import type { CodeGuruSecurityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScans: (
  config: CodeGuruSecurityPaginationConfiguration,
  input: ListScansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScansCommandOutput, NonNullable<ListScansCommandOutput["summaries"]>[number]> = createPaginator<
  CodeGuruSecurityPaginationConfiguration,
  ListScansCommandInput,
  ListScansCommandOutput,
  NonNullable<ListScansCommandOutput["summaries"]>[number]
>(CodeGuruSecurityClient, ListScansCommand, "nextToken", "nextToken", "maxResults", "summaries");
