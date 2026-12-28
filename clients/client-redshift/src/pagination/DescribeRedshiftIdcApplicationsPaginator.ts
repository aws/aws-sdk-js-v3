// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRedshiftIdcApplicationsCommand,
  DescribeRedshiftIdcApplicationsCommandInput,
  DescribeRedshiftIdcApplicationsCommandOutput,
} from "../commands/DescribeRedshiftIdcApplicationsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRedshiftIdcApplications: (
  config: RedshiftPaginationConfiguration,
  input: DescribeRedshiftIdcApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRedshiftIdcApplicationsCommandOutput, NonNullable<DescribeRedshiftIdcApplicationsCommandOutput["RedshiftIdcApplications"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeRedshiftIdcApplicationsCommandInput,
  DescribeRedshiftIdcApplicationsCommandOutput,
  NonNullable<DescribeRedshiftIdcApplicationsCommandOutput["RedshiftIdcApplications"]>[number]
>(RedshiftClient, DescribeRedshiftIdcApplicationsCommand, "Marker", "Marker", "MaxRecords", "RedshiftIdcApplications");
