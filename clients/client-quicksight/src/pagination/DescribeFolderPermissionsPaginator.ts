// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFolderPermissionsCommand,
  DescribeFolderPermissionsCommandInput,
  DescribeFolderPermissionsCommandOutput,
} from "../commands/DescribeFolderPermissionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFolderPermissions: (
  config: QuickSightPaginationConfiguration,
  input: DescribeFolderPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFolderPermissionsCommandOutput, NonNullable<DescribeFolderPermissionsCommandOutput["Permissions"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  DescribeFolderPermissionsCommandInput,
  DescribeFolderPermissionsCommandOutput,
  NonNullable<DescribeFolderPermissionsCommandOutput["Permissions"]>[number]
>(QuickSightClient, DescribeFolderPermissionsCommand, "NextToken", "NextToken", "MaxResults", "Permissions");
