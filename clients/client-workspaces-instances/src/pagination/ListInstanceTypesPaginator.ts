// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceTypesCommand,
  ListInstanceTypesCommandInput,
  ListInstanceTypesCommandOutput,
} from "../commands/ListInstanceTypesCommand";
import { WorkspacesInstancesClient } from "../WorkspacesInstancesClient";
import type { WorkspacesInstancesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceTypes: (
  config: WorkspacesInstancesPaginationConfiguration,
  input: ListInstanceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceTypesCommandOutput, NonNullable<ListInstanceTypesCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  WorkspacesInstancesPaginationConfiguration,
  ListInstanceTypesCommandInput,
  ListInstanceTypesCommandOutput,
  NonNullable<ListInstanceTypesCommandOutput["InstanceTypes"]>[number]
>(WorkspacesInstancesClient, ListInstanceTypesCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
