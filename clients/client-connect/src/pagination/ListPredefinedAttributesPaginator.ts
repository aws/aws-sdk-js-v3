// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPredefinedAttributesCommand,
  ListPredefinedAttributesCommandInput,
  ListPredefinedAttributesCommandOutput,
} from "../commands/ListPredefinedAttributesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPredefinedAttributes: (
  config: ConnectPaginationConfiguration,
  input: ListPredefinedAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPredefinedAttributesCommandOutput, NonNullable<ListPredefinedAttributesCommandOutput["PredefinedAttributeSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListPredefinedAttributesCommandInput,
  ListPredefinedAttributesCommandOutput,
  NonNullable<ListPredefinedAttributesCommandOutput["PredefinedAttributeSummaryList"]>[number]
>(ConnectClient, ListPredefinedAttributesCommand, "NextToken", "NextToken", "MaxResults", "PredefinedAttributeSummaryList");
