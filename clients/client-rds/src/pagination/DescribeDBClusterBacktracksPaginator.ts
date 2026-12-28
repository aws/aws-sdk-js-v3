// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterBacktracksCommand,
  DescribeDBClusterBacktracksCommandInput,
  DescribeDBClusterBacktracksCommandOutput,
} from "../commands/DescribeDBClusterBacktracksCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterBacktracks: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterBacktracksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterBacktracksCommandOutput, NonNullable<DescribeDBClusterBacktracksCommandOutput["DBClusterBacktracks"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterBacktracksCommandInput,
  DescribeDBClusterBacktracksCommandOutput,
  NonNullable<DescribeDBClusterBacktracksCommandOutput["DBClusterBacktracks"]>[number]
>(RDSClient, DescribeDBClusterBacktracksCommand, "Marker", "Marker", "MaxRecords", "DBClusterBacktracks");
