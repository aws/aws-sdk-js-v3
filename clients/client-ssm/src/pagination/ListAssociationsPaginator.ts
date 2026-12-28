// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociationsCommand,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
} from "../commands/ListAssociationsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociations: (
  config: SSMPaginationConfiguration,
  input: ListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociationsCommandOutput, NonNullable<ListAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
  NonNullable<ListAssociationsCommandOutput["Associations"]>[number]
>(SSMClient, ListAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
