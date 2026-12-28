// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListCellsCommand, ListCellsCommandInput, ListCellsCommandOutput } from "../commands/ListCellsCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCells: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: ListCellsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCellsCommandOutput, NonNullable<ListCellsCommandOutput["Cells"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  ListCellsCommandInput,
  ListCellsCommandOutput,
  NonNullable<ListCellsCommandOutput["Cells"]>[number]
>(Route53RecoveryReadinessClient, ListCellsCommand, "NextToken", "NextToken", "MaxResults", "Cells");
