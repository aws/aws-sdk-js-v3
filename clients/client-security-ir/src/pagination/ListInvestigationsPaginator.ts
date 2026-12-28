// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvestigationsCommand,
  ListInvestigationsCommandInput,
  ListInvestigationsCommandOutput,
} from "../commands/ListInvestigationsCommand";
import { SecurityIRClient } from "../SecurityIRClient";
import type { SecurityIRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvestigations: (
  config: SecurityIRPaginationConfiguration,
  input: ListInvestigationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvestigationsCommandOutput, NonNullable<ListInvestigationsCommandOutput["investigationActions"]>[number]> = createPaginator<
  SecurityIRPaginationConfiguration,
  ListInvestigationsCommandInput,
  ListInvestigationsCommandOutput,
  NonNullable<ListInvestigationsCommandOutput["investigationActions"]>[number]
>(SecurityIRClient, ListInvestigationsCommand, "nextToken", "nextToken", "maxResults", "investigationActions");
