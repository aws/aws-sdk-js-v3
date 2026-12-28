// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessPointsForObjectLambdaCommand,
  ListAccessPointsForObjectLambdaCommandInput,
  ListAccessPointsForObjectLambdaCommandOutput,
} from "../commands/ListAccessPointsForObjectLambdaCommand";
import { S3ControlClient } from "../S3ControlClient";
import type { S3ControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPointsForObjectLambda: (
  config: S3ControlPaginationConfiguration,
  input: ListAccessPointsForObjectLambdaCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPointsForObjectLambdaCommandOutput, NonNullable<ListAccessPointsForObjectLambdaCommandOutput["ObjectLambdaAccessPointList"]>[number]> = createPaginator<
  S3ControlPaginationConfiguration,
  ListAccessPointsForObjectLambdaCommandInput,
  ListAccessPointsForObjectLambdaCommandOutput,
  NonNullable<ListAccessPointsForObjectLambdaCommandOutput["ObjectLambdaAccessPointList"]>[number]
>(S3ControlClient, ListAccessPointsForObjectLambdaCommand, "NextToken", "NextToken", "MaxResults", "ObjectLambdaAccessPointList");
