// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListTieringConfigurationsCommand,
  ListTieringConfigurationsCommandInput,
  ListTieringConfigurationsCommandOutput,
} from "../commands/ListTieringConfigurationsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTieringConfigurations: (
  config: BackupPaginationConfiguration,
  input: ListTieringConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTieringConfigurationsCommandOutput, NonNullable<ListTieringConfigurationsCommandOutput["TieringConfigurations"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListTieringConfigurationsCommandInput,
  ListTieringConfigurationsCommandOutput,
  NonNullable<ListTieringConfigurationsCommandOutput["TieringConfigurations"]>[number]
>(BackupClient, ListTieringConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "TieringConfigurations");
