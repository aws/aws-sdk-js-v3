// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessPointsCommand,
  ListAccessPointsCommandInput,
  ListAccessPointsCommandOutput,
} from "../commands/ListAccessPointsCommand";
import { S3FilesClient } from "../S3FilesClient";
import type { S3FilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPoints: (
  config: S3FilesPaginationConfiguration,
  input: ListAccessPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPointsCommandOutput, NonNullable<ListAccessPointsCommandOutput["accessPoints"]>[number]> = createPaginator<
  S3FilesPaginationConfiguration,
  ListAccessPointsCommandInput,
  ListAccessPointsCommandOutput,
  NonNullable<ListAccessPointsCommandOutput["accessPoints"]>[number]
>(S3FilesClient, ListAccessPointsCommand, "nextToken", "nextToken", "maxResults", "accessPoints");
