// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSharedEndpointsCommand,
  ListSharedEndpointsCommandInput,
  ListSharedEndpointsCommandOutput,
} from "../commands/ListSharedEndpointsCommand";
import { S3OutpostsClient } from "../S3OutpostsClient";
import type { S3OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSharedEndpoints: (
  config: S3OutpostsPaginationConfiguration,
  input: ListSharedEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSharedEndpointsCommandOutput, NonNullable<ListSharedEndpointsCommandOutput["Endpoints"]>[number]> = createPaginator<
  S3OutpostsPaginationConfiguration,
  ListSharedEndpointsCommandInput,
  ListSharedEndpointsCommandOutput,
  NonNullable<ListSharedEndpointsCommandOutput["Endpoints"]>[number]
>(S3OutpostsClient, ListSharedEndpointsCommand, "NextToken", "NextToken", "MaxResults", "Endpoints");
