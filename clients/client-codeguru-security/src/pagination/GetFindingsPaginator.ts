// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeGuruSecurityClient } from "../CodeGuruSecurityClient";
import { GetFindingsCommand, GetFindingsCommandInput, GetFindingsCommandOutput } from "../commands/GetFindingsCommand";
import type { CodeGuruSecurityPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindings: (
  config: CodeGuruSecurityPaginationConfiguration,
  input: GetFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingsCommandOutput, NonNullable<GetFindingsCommandOutput["findings"]>[number]> = createPaginator<
  CodeGuruSecurityPaginationConfiguration,
  GetFindingsCommandInput,
  GetFindingsCommandOutput,
  NonNullable<GetFindingsCommandOutput["findings"]>[number]
>(CodeGuruSecurityClient, GetFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
