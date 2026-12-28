// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOutpostSupportedInstanceTypesCommand,
  GetOutpostSupportedInstanceTypesCommandInput,
  GetOutpostSupportedInstanceTypesCommandOutput,
} from "../commands/GetOutpostSupportedInstanceTypesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOutpostSupportedInstanceTypes: (
  config: OutpostsPaginationConfiguration,
  input: GetOutpostSupportedInstanceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOutpostSupportedInstanceTypesCommandOutput, NonNullable<GetOutpostSupportedInstanceTypesCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  GetOutpostSupportedInstanceTypesCommandInput,
  GetOutpostSupportedInstanceTypesCommandOutput,
  NonNullable<GetOutpostSupportedInstanceTypesCommandOutput["InstanceTypes"]>[number]
>(OutpostsClient, GetOutpostSupportedInstanceTypesCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
