// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  QueryObjectsCommand,
  QueryObjectsCommandInput,
  QueryObjectsCommandOutput,
} from "../commands/QueryObjectsCommand";
import { DataPipelineClient } from "../DataPipelineClient";
import type { DataPipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQueryObjects: (
  config: DataPipelinePaginationConfiguration,
  input: QueryObjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryObjectsCommandOutput, NonNullable<QueryObjectsCommandOutput["ids"]>[number]> = createPaginator<
  DataPipelinePaginationConfiguration,
  QueryObjectsCommandInput,
  QueryObjectsCommandOutput,
  NonNullable<QueryObjectsCommandOutput["ids"]>[number]
>(DataPipelineClient, QueryObjectsCommand, "marker", "marker", "limit", "ids");
