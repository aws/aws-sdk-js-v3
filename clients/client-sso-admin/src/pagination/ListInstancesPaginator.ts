// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstancesCommand,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
} from "../commands/ListInstancesCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstances: (
  config: SSOAdminPaginationConfiguration,
  input: ListInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
  NonNullable<ListInstancesCommandOutput["Instances"]>[number]
>(SSOAdminClient, ListInstancesCommand, "NextToken", "NextToken", "MaxResults", "Instances");
