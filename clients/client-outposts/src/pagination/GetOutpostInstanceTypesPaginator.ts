// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOutpostInstanceTypesCommand,
  GetOutpostInstanceTypesCommandInput,
  GetOutpostInstanceTypesCommandOutput,
} from "../commands/GetOutpostInstanceTypesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOutpostInstanceTypes: (
  config: OutpostsPaginationConfiguration,
  input: GetOutpostInstanceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOutpostInstanceTypesCommandOutput, NonNullable<GetOutpostInstanceTypesCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  GetOutpostInstanceTypesCommandInput,
  GetOutpostInstanceTypesCommandOutput,
  NonNullable<GetOutpostInstanceTypesCommandOutput["InstanceTypes"]>[number]
>(OutpostsClient, GetOutpostInstanceTypesCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
