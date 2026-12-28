// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import { ListTypesCommand, ListTypesCommandInput, ListTypesCommandOutput } from "../commands/ListTypesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTypes: (
  config: CloudFormationPaginationConfiguration,
  input: ListTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTypesCommandOutput, NonNullable<ListTypesCommandOutput["TypeSummaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListTypesCommandInput,
  ListTypesCommandOutput,
  NonNullable<ListTypesCommandOutput["TypeSummaries"]>[number]
>(CloudFormationClient, ListTypesCommand, "NextToken", "NextToken", "MaxResults", "TypeSummaries");
