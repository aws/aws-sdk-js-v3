// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceAttributesCommand,
  ListInstanceAttributesCommandInput,
  ListInstanceAttributesCommandOutput,
} from "../commands/ListInstanceAttributesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceAttributes: (
  config: ConnectPaginationConfiguration,
  input: ListInstanceAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceAttributesCommandOutput, NonNullable<ListInstanceAttributesCommandOutput["Attributes"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListInstanceAttributesCommandInput,
  ListInstanceAttributesCommandOutput,
  NonNullable<ListInstanceAttributesCommandOutput["Attributes"]>[number]
>(ConnectClient, ListInstanceAttributesCommand, "NextToken", "NextToken", "MaxResults", "Attributes");
