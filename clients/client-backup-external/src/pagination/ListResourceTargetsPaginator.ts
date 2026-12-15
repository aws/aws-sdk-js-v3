// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListResourceTargetsCommandOutput> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListResourceTargetsCommandInput,
  ListResourceTargetsCommandOutput
>(BackupExternalClient, ListResourceTargetsCommand, "NextToken", "NextToken", "MaxResults");
