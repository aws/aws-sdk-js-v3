// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrderableInstanceTypesCommand,
  ListOrderableInstanceTypesCommandInput,
  ListOrderableInstanceTypesCommandOutput,
} from "../commands/ListOrderableInstanceTypesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrderableInstanceTypes: (
  config: OutpostsPaginationConfiguration,
  input: ListOrderableInstanceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrderableInstanceTypesCommandOutput, NonNullable<ListOrderableInstanceTypesCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListOrderableInstanceTypesCommandInput,
  ListOrderableInstanceTypesCommandOutput,
  NonNullable<ListOrderableInstanceTypesCommandOutput["InstanceTypes"]>[number]
>(OutpostsClient, ListOrderableInstanceTypesCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
