// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupExternalClient } from "../BackupExternalClient";
import {
  ListResourceTargetsCommand,
  ListResourceTargetsCommandInput,
  ListResourceTargetsCommandOutput,
} from "../commands/ListResourceTargetsCommand";
import type { BackupExternalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceTargets: (
  config: BackupExternalPaginationConfiguration,
  input: ListResourceTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceTargetsCommandOutput, NonNullable<ListResourceTargetsCommandOutput["Items"]>[number]> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListResourceTargetsCommandInput,
  ListResourceTargetsCommandOutput,
  NonNullable<ListResourceTargetsCommandOutput["Items"]>[number]
>(BackupExternalClient, ListResourceTargetsCommand, "NextToken", "NextToken", "MaxResults", "Items");
