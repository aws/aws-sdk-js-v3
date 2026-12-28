// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCaseRulesCommand,
  ListCaseRulesCommandInput,
  ListCaseRulesCommandOutput,
} from "../commands/ListCaseRulesCommand";
import { ConnectCasesClient } from "../ConnectCasesClient";
import type { ConnectCasesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCaseRules: (
  config: ConnectCasesPaginationConfiguration,
  input: ListCaseRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCaseRulesCommandOutput, NonNullable<ListCaseRulesCommandOutput["caseRules"]>[number]> = createPaginator<
  ConnectCasesPaginationConfiguration,
  ListCaseRulesCommandInput,
  ListCaseRulesCommandOutput,
  NonNullable<ListCaseRulesCommandOutput["caseRules"]>[number]
>(ConnectCasesClient, ListCaseRulesCommand, "nextToken", "nextToken", "maxResults", "caseRules");
