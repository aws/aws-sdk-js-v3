// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTagsForOrganizationCommand,
  DescribeTagsForOrganizationCommandInput,
  DescribeTagsForOrganizationCommandOutput,
} from "../commands/DescribeTagsForOrganizationCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTagsForOrganization: (
  config: HealthPaginationConfiguration,
  input: DescribeTagsForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsForOrganizationCommandOutput, NonNullable<DescribeTagsForOrganizationCommandOutput["tags"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeTagsForOrganizationCommandInput,
  DescribeTagsForOrganizationCommandOutput,
  NonNullable<DescribeTagsForOrganizationCommandOutput["tags"]>[number]
>(HealthClient, DescribeTagsForOrganizationCommand, "nextToken", "nextToken", "maxResults", "tags");
