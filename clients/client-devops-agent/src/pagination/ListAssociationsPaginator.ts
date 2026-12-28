// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociationsCommand,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
} from "../commands/ListAssociationsCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociations: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociationsCommandOutput, NonNullable<ListAssociationsCommandOutput["associations"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
  NonNullable<ListAssociationsCommandOutput["associations"]>[number]
>(DevOpsAgentClient, ListAssociationsCommand, "nextToken", "nextToken", "maxResults", "associations");
