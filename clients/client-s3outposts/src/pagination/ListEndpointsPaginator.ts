// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointsCommand,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
} from "../commands/ListEndpointsCommand";
import { S3OutpostsClient } from "../S3OutpostsClient";
import type { S3OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpoints: (
  config: S3OutpostsPaginationConfiguration,
  input: ListEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointsCommandOutput, NonNullable<ListEndpointsCommandOutput["Endpoints"]>[number]> = createPaginator<
  S3OutpostsPaginationConfiguration,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
  NonNullable<ListEndpointsCommandOutput["Endpoints"]>[number]
>(S3OutpostsClient, ListEndpointsCommand, "NextToken", "NextToken", "MaxResults", "Endpoints");
