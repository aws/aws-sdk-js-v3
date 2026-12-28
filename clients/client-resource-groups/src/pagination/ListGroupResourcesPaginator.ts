// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupResourcesCommand,
  ListGroupResourcesCommandInput,
  ListGroupResourcesCommandOutput,
} from "../commands/ListGroupResourcesCommand";
import { ResourceGroupsClient } from "../ResourceGroupsClient";
import type { ResourceGroupsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupResources: (
  config: ResourceGroupsPaginationConfiguration,
  input: ListGroupResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupResourcesCommandOutput, NonNullable<ListGroupResourcesCommandOutput["ResourceIdentifiers"]>[number]> = createPaginator<
  ResourceGroupsPaginationConfiguration,
  ListGroupResourcesCommandInput,
  ListGroupResourcesCommandOutput,
  NonNullable<ListGroupResourcesCommandOutput["ResourceIdentifiers"]>[number]
>(ResourceGroupsClient, ListGroupResourcesCommand, "NextToken", "NextToken", "MaxResults", "ResourceIdentifiers");
