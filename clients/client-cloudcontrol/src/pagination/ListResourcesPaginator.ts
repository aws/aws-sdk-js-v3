// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudControlClient } from "../CloudControlClient";
import {
  ListResourcesCommand,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
} from "../commands/ListResourcesCommand";
import type { CloudControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResources: (
  config: CloudControlPaginationConfiguration,
  input: ListResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcesCommandOutput, NonNullable<ListResourcesCommandOutput["ResourceDescriptions"]>[number]> = createPaginator<
  CloudControlPaginationConfiguration,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
  NonNullable<ListResourcesCommandOutput["ResourceDescriptions"]>[number]
>(CloudControlClient, ListResourcesCommand, "NextToken", "NextToken", "MaxResults", "ResourceDescriptions");
