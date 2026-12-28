// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetDataLakeSourcesCommand,
  GetDataLakeSourcesCommandInput,
  GetDataLakeSourcesCommandOutput,
} from "../commands/GetDataLakeSourcesCommand";
import { SecurityLakeClient } from "../SecurityLakeClient";
import type { SecurityLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDataLakeSources: (
  config: SecurityLakePaginationConfiguration,
  input: GetDataLakeSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDataLakeSourcesCommandOutput, NonNullable<GetDataLakeSourcesCommandOutput["dataLakeSources"]>[number]> = createPaginator<
  SecurityLakePaginationConfiguration,
  GetDataLakeSourcesCommandInput,
  GetDataLakeSourcesCommandOutput,
  NonNullable<GetDataLakeSourcesCommandOutput["dataLakeSources"]>[number]
>(SecurityLakeClient, GetDataLakeSourcesCommand, "nextToken", "nextToken", "maxResults", "dataLakeSources");
