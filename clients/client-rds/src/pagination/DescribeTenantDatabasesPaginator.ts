// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTenantDatabasesCommand,
  DescribeTenantDatabasesCommandInput,
  DescribeTenantDatabasesCommandOutput,
} from "../commands/DescribeTenantDatabasesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTenantDatabases: (
  config: RDSPaginationConfiguration,
  input: DescribeTenantDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTenantDatabasesCommandOutput, NonNullable<DescribeTenantDatabasesCommandOutput["TenantDatabases"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeTenantDatabasesCommandInput,
  DescribeTenantDatabasesCommandOutput,
  NonNullable<DescribeTenantDatabasesCommandOutput["TenantDatabases"]>[number]
>(RDSClient, DescribeTenantDatabasesCommand, "Marker", "Marker", "MaxRecords", "TenantDatabases");
