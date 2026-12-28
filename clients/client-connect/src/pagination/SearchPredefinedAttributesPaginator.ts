// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchPredefinedAttributesCommand,
  SearchPredefinedAttributesCommandInput,
  SearchPredefinedAttributesCommandOutput,
} from "../commands/SearchPredefinedAttributesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchPredefinedAttributes: (
  config: ConnectPaginationConfiguration,
  input: SearchPredefinedAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchPredefinedAttributesCommandOutput, NonNullable<SearchPredefinedAttributesCommandOutput["PredefinedAttributes"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchPredefinedAttributesCommandInput,
  SearchPredefinedAttributesCommandOutput,
  NonNullable<SearchPredefinedAttributesCommandOutput["PredefinedAttributes"]>[number]
>(ConnectClient, SearchPredefinedAttributesCommand, "NextToken", "NextToken", "MaxResults", "PredefinedAttributes");
