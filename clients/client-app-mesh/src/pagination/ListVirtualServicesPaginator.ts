// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import {
  ListVirtualServicesCommand,
  ListVirtualServicesCommandInput,
  ListVirtualServicesCommandOutput,
} from "../commands/ListVirtualServicesCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualServices: (
  config: AppMeshPaginationConfiguration,
  input: ListVirtualServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualServicesCommandOutput, NonNullable<ListVirtualServicesCommandOutput["virtualServices"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListVirtualServicesCommandInput,
  ListVirtualServicesCommandOutput,
  NonNullable<ListVirtualServicesCommandOutput["virtualServices"]>[number]
>(AppMeshClient, ListVirtualServicesCommand, "nextToken", "nextToken", "limit", "virtualServices");
