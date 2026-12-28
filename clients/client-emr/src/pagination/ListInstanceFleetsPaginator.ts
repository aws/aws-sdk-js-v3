// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceFleetsCommand,
  ListInstanceFleetsCommandInput,
  ListInstanceFleetsCommandOutput,
} from "../commands/ListInstanceFleetsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceFleets: (
  config: EMRPaginationConfiguration,
  input: ListInstanceFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceFleetsCommandOutput, NonNullable<ListInstanceFleetsCommandOutput["InstanceFleets"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListInstanceFleetsCommandInput,
  ListInstanceFleetsCommandOutput,
  NonNullable<ListInstanceFleetsCommandOutput["InstanceFleets"]>[number]
>(EMRClient, ListInstanceFleetsCommand, "Marker", "Marker", "", "InstanceFleets");
