// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStudioSessionMappingsCommand,
  ListStudioSessionMappingsCommandInput,
  ListStudioSessionMappingsCommandOutput,
} from "../commands/ListStudioSessionMappingsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudioSessionMappings: (
  config: EMRPaginationConfiguration,
  input: ListStudioSessionMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStudioSessionMappingsCommandOutput, NonNullable<ListStudioSessionMappingsCommandOutput["SessionMappings"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListStudioSessionMappingsCommandInput,
  ListStudioSessionMappingsCommandOutput,
  NonNullable<ListStudioSessionMappingsCommandOutput["SessionMappings"]>[number]
>(EMRClient, ListStudioSessionMappingsCommand, "Marker", "Marker", "", "SessionMappings");
