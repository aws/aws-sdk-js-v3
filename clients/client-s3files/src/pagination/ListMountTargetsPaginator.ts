// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMountTargetsCommand,
  ListMountTargetsCommandInput,
  ListMountTargetsCommandOutput,
} from "../commands/ListMountTargetsCommand";
import { S3FilesClient } from "../S3FilesClient";
import type { S3FilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMountTargets: (
  config: S3FilesPaginationConfiguration,
  input: ListMountTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMountTargetsCommandOutput, NonNullable<ListMountTargetsCommandOutput["mountTargets"]>[number]> = createPaginator<
  S3FilesPaginationConfiguration,
  ListMountTargetsCommandInput,
  ListMountTargetsCommandOutput,
  NonNullable<ListMountTargetsCommandOutput["mountTargets"]>[number]
>(S3FilesClient, ListMountTargetsCommand, "nextToken", "nextToken", "maxResults", "mountTargets");
