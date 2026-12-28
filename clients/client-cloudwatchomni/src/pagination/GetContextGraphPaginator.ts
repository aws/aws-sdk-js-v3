// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  GetContextGraphCommand,
  GetContextGraphCommandInput,
  GetContextGraphCommandOutput,
} from "../commands/GetContextGraphCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetContextGraph: (
  config: CloudWatchOmniPaginationConfiguration,
  input: GetContextGraphCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetContextGraphCommandOutput, NonNullable<GetContextGraphCommandOutput["nodes"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  GetContextGraphCommandInput,
  GetContextGraphCommandOutput,
  NonNullable<GetContextGraphCommandOutput["nodes"]>[number]
>(CloudWatchOmniClient, GetContextGraphCommand, "nextToken", "nextToken", "maxResults", "nodes");
