// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListAcmeEndpointsCommand,
  ListAcmeEndpointsCommandInput,
  ListAcmeEndpointsCommandOutput,
} from "../commands/ListAcmeEndpointsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAcmeEndpoints: (
  config: ACMPaginationConfiguration,
  input: ListAcmeEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAcmeEndpointsCommandOutput, NonNullable<ListAcmeEndpointsCommandOutput["AcmeEndpoints"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListAcmeEndpointsCommandInput,
  ListAcmeEndpointsCommandOutput,
  NonNullable<ListAcmeEndpointsCommandOutput["AcmeEndpoints"]>[number]
>(ACMClient, ListAcmeEndpointsCommand, "NextToken", "NextToken", "MaxResults", "AcmeEndpoints");
