// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFileSystemsCommand,
  ListFileSystemsCommandInput,
  ListFileSystemsCommandOutput,
} from "../commands/ListFileSystemsCommand";
import { S3FilesClient } from "../S3FilesClient";
import type { S3FilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFileSystems: (
  config: S3FilesPaginationConfiguration,
  input: ListFileSystemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFileSystemsCommandOutput, NonNullable<ListFileSystemsCommandOutput["fileSystems"]>[number]> = createPaginator<
  S3FilesPaginationConfiguration,
  ListFileSystemsCommandInput,
  ListFileSystemsCommandOutput,
  NonNullable<ListFileSystemsCommandOutput["fileSystems"]>[number]
>(S3FilesClient, ListFileSystemsCommand, "nextToken", "nextToken", "maxResults", "fileSystems");
