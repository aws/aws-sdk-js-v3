// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListModelMonitorConfigsCommand,
  ListModelMonitorConfigsCommandInput,
  ListModelMonitorConfigsCommandOutput,
} from "../commands/ListModelMonitorConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelMonitorConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListModelMonitorConfigsCommandInput,
  ...rest: any[]
) => Paginator<ListModelMonitorConfigsCommandOutput> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelMonitorConfigsCommandInput,
  ListModelMonitorConfigsCommandOutput
>(SageMakerClient, ListModelMonitorConfigsCommand, "NextToken", "NextToken", "MaxResults");
