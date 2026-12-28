// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApprovedOriginsCommand,
  ListApprovedOriginsCommandInput,
  ListApprovedOriginsCommandOutput,
} from "../commands/ListApprovedOriginsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApprovedOrigins: (
  config: ConnectPaginationConfiguration,
  input: ListApprovedOriginsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApprovedOriginsCommandOutput, NonNullable<ListApprovedOriginsCommandOutput["Origins"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListApprovedOriginsCommandInput,
  ListApprovedOriginsCommandOutput,
  NonNullable<ListApprovedOriginsCommandOutput["Origins"]>[number]
>(ConnectClient, ListApprovedOriginsCommand, "NextToken", "NextToken", "MaxResults", "Origins");
