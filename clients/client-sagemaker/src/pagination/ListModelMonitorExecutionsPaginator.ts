// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListModelMonitorExecutionsCommand,
  ListModelMonitorExecutionsCommandInput,
  ListModelMonitorExecutionsCommandOutput,
} from "../commands/ListModelMonitorExecutionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelMonitorExecutions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelMonitorExecutionsCommandInput,
  ...rest: any[]
) => Paginator<ListModelMonitorExecutionsCommandOutput> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelMonitorExecutionsCommandInput,
  ListModelMonitorExecutionsCommandOutput
>(SageMakerClient, ListModelMonitorExecutionsCommand, "NextToken", "NextToken", "MaxResults");
