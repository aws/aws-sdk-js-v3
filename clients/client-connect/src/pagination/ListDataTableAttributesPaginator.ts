// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataTableAttributesCommand,
  ListDataTableAttributesCommandInput,
  ListDataTableAttributesCommandOutput,
} from "../commands/ListDataTableAttributesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataTableAttributes: (
  config: ConnectPaginationConfiguration,
  input: ListDataTableAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataTableAttributesCommandOutput, NonNullable<ListDataTableAttributesCommandOutput["Attributes"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListDataTableAttributesCommandInput,
  ListDataTableAttributesCommandOutput,
  NonNullable<ListDataTableAttributesCommandOutput["Attributes"]>[number]
>(ConnectClient, ListDataTableAttributesCommand, "NextToken", "NextToken", "MaxResults", "Attributes");
