// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedEndpointsCommand,
  ListManagedEndpointsCommandInput,
  ListManagedEndpointsCommandOutput,
} from "../commands/ListManagedEndpointsCommand";
import { EMRContainersClient } from "../EMRContainersClient";
import type { EMRContainersPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedEndpoints: (
  config: EMRContainersPaginationConfiguration,
  input: ListManagedEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedEndpointsCommandOutput, NonNullable<ListManagedEndpointsCommandOutput["endpoints"]>[number]> = createPaginator<
  EMRContainersPaginationConfiguration,
  ListManagedEndpointsCommandInput,
  ListManagedEndpointsCommandOutput,
  NonNullable<ListManagedEndpointsCommandOutput["endpoints"]>[number]
>(EMRContainersClient, ListManagedEndpointsCommand, "nextToken", "nextToken", "maxResults", "endpoints");
