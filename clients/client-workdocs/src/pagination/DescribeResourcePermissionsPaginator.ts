// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeResourcePermissionsCommand,
  DescribeResourcePermissionsCommandInput,
  DescribeResourcePermissionsCommandOutput,
} from "../commands/DescribeResourcePermissionsCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeResourcePermissions: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeResourcePermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeResourcePermissionsCommandOutput, NonNullable<DescribeResourcePermissionsCommandOutput["Principals"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeResourcePermissionsCommandInput,
  DescribeResourcePermissionsCommandOutput,
  NonNullable<DescribeResourcePermissionsCommandOutput["Principals"]>[number]
>(WorkDocsClient, DescribeResourcePermissionsCommand, "Marker", "Marker", "Limit", "Principals");
