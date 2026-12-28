// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstancesCommand,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
} from "../commands/ListInstancesCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstances: (
  config: EMRPaginationConfiguration,
  input: ListInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
  NonNullable<ListInstancesCommandOutput["Instances"]>[number]
>(EMRClient, ListInstancesCommand, "Marker", "Marker", "", "Instances");
