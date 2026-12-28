// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFolderResolvedPermissionsCommand,
  DescribeFolderResolvedPermissionsCommandInput,
  DescribeFolderResolvedPermissionsCommandOutput,
} from "../commands/DescribeFolderResolvedPermissionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFolderResolvedPermissions: (
  config: QuickSightPaginationConfiguration,
  input: DescribeFolderResolvedPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFolderResolvedPermissionsCommandOutput, NonNullable<DescribeFolderResolvedPermissionsCommandOutput["Permissions"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  DescribeFolderResolvedPermissionsCommandInput,
  DescribeFolderResolvedPermissionsCommandOutput,
  NonNullable<DescribeFolderResolvedPermissionsCommandOutput["Permissions"]>[number]
>(QuickSightClient, DescribeFolderResolvedPermissionsCommand, "NextToken", "NextToken", "MaxResults", "Permissions");
