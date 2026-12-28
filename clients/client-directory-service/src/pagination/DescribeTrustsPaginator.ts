// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrustsCommand,
  DescribeTrustsCommandInput,
  DescribeTrustsCommandOutput,
} from "../commands/DescribeTrustsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrusts: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeTrustsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrustsCommandOutput, NonNullable<DescribeTrustsCommandOutput["Trusts"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeTrustsCommandInput,
  DescribeTrustsCommandOutput,
  NonNullable<DescribeTrustsCommandOutput["Trusts"]>[number]
>(DirectoryServiceClient, DescribeTrustsCommand, "NextToken", "NextToken", "Limit", "Trusts");
