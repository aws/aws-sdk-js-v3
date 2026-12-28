// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventSourceMappingsCommand,
  ListEventSourceMappingsCommandInput,
  ListEventSourceMappingsCommandOutput,
} from "../commands/ListEventSourceMappingsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventSourceMappings: (
  config: LambdaPaginationConfiguration,
  input: ListEventSourceMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventSourceMappingsCommandOutput, NonNullable<ListEventSourceMappingsCommandOutput["EventSourceMappings"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListEventSourceMappingsCommandInput,
  ListEventSourceMappingsCommandOutput,
  NonNullable<ListEventSourceMappingsCommandOutput["EventSourceMappings"]>[number]
>(LambdaClient, ListEventSourceMappingsCommand, "Marker", "NextMarker", "MaxItems", "EventSourceMappings");
