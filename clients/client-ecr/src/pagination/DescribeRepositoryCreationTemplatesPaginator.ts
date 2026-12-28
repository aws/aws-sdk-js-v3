// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRepositoryCreationTemplatesCommand,
  DescribeRepositoryCreationTemplatesCommandInput,
  DescribeRepositoryCreationTemplatesCommandOutput,
} from "../commands/DescribeRepositoryCreationTemplatesCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRepositoryCreationTemplates: (
  config: ECRPaginationConfiguration,
  input: DescribeRepositoryCreationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRepositoryCreationTemplatesCommandOutput, NonNullable<DescribeRepositoryCreationTemplatesCommandOutput["repositoryCreationTemplates"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  DescribeRepositoryCreationTemplatesCommandInput,
  DescribeRepositoryCreationTemplatesCommandOutput,
  NonNullable<DescribeRepositoryCreationTemplatesCommandOutput["repositoryCreationTemplates"]>[number]
>(ECRClient, DescribeRepositoryCreationTemplatesCommand, "nextToken", "nextToken", "maxResults", "repositoryCreationTemplates");
