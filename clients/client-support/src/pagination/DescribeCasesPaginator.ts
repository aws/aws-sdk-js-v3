// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCasesCommand,
  DescribeCasesCommandInput,
  DescribeCasesCommandOutput,
} from "../commands/DescribeCasesCommand";
import { SupportClient } from "../SupportClient";
import type { SupportPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCases: (
  config: SupportPaginationConfiguration,
  input: DescribeCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCasesCommandOutput, NonNullable<DescribeCasesCommandOutput["cases"]>[number]> = createPaginator<
  SupportPaginationConfiguration,
  DescribeCasesCommandInput,
  DescribeCasesCommandOutput,
  NonNullable<DescribeCasesCommandOutput["cases"]>[number]
>(SupportClient, DescribeCasesCommand, "nextToken", "nextToken", "maxResults", "cases");
