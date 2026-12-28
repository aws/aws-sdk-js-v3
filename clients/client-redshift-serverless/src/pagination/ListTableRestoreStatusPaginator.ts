// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTableRestoreStatusCommand,
  ListTableRestoreStatusCommandInput,
  ListTableRestoreStatusCommandOutput,
} from "../commands/ListTableRestoreStatusCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTableRestoreStatus: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListTableRestoreStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTableRestoreStatusCommandOutput, NonNullable<ListTableRestoreStatusCommandOutput["tableRestoreStatuses"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListTableRestoreStatusCommandInput,
  ListTableRestoreStatusCommandOutput,
  NonNullable<ListTableRestoreStatusCommandOutput["tableRestoreStatuses"]>[number]
>(RedshiftServerlessClient, ListTableRestoreStatusCommand, "nextToken", "nextToken", "maxResults", "tableRestoreStatuses");
