// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryPointsCommand,
  ListRecoveryPointsCommandInput,
  ListRecoveryPointsCommandOutput,
} from "../commands/ListRecoveryPointsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryPoints: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListRecoveryPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryPointsCommandOutput, NonNullable<ListRecoveryPointsCommandOutput["recoveryPoints"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListRecoveryPointsCommandInput,
  ListRecoveryPointsCommandOutput,
  NonNullable<ListRecoveryPointsCommandOutput["recoveryPoints"]>[number]
>(RedshiftServerlessClient, ListRecoveryPointsCommand, "nextToken", "nextToken", "maxResults", "recoveryPoints");
