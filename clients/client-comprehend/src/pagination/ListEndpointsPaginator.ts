// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointsCommand,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
} from "../commands/ListEndpointsCommand";
import { ComprehendClient } from "../ComprehendClient";
import type { ComprehendPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpoints: (
  config: ComprehendPaginationConfiguration,
  input: ListEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointsCommandOutput, NonNullable<ListEndpointsCommandOutput["EndpointPropertiesList"]>[number]> = createPaginator<
  ComprehendPaginationConfiguration,
  ListEndpointsCommandInput,
  ListEndpointsCommandOutput,
  NonNullable<ListEndpointsCommandOutput["EndpointPropertiesList"]>[number]
>(ComprehendClient, ListEndpointsCommand, "NextToken", "NextToken", "MaxResults", "EndpointPropertiesList");
