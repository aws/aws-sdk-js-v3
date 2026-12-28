// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAffectedEntitiesForOrganizationCommand,
  DescribeAffectedEntitiesForOrganizationCommandInput,
  DescribeAffectedEntitiesForOrganizationCommandOutput,
} from "../commands/DescribeAffectedEntitiesForOrganizationCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAffectedEntitiesForOrganization: (
  config: HealthPaginationConfiguration,
  input: DescribeAffectedEntitiesForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAffectedEntitiesForOrganizationCommandOutput, NonNullable<DescribeAffectedEntitiesForOrganizationCommandOutput["entities"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeAffectedEntitiesForOrganizationCommandInput,
  DescribeAffectedEntitiesForOrganizationCommandOutput,
  NonNullable<DescribeAffectedEntitiesForOrganizationCommandOutput["entities"]>[number]
>(HealthClient, DescribeAffectedEntitiesForOrganizationCommand, "nextToken", "nextToken", "maxResults", "entities");
