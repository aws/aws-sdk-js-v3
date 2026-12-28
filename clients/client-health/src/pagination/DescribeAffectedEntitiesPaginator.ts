// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAffectedEntitiesCommand,
  DescribeAffectedEntitiesCommandInput,
  DescribeAffectedEntitiesCommandOutput,
} from "../commands/DescribeAffectedEntitiesCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAffectedEntities: (
  config: HealthPaginationConfiguration,
  input: DescribeAffectedEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAffectedEntitiesCommandOutput, NonNullable<DescribeAffectedEntitiesCommandOutput["entities"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeAffectedEntitiesCommandInput,
  DescribeAffectedEntitiesCommandOutput,
  NonNullable<DescribeAffectedEntitiesCommandOutput["entities"]>[number]
>(HealthClient, DescribeAffectedEntitiesCommand, "nextToken", "nextToken", "maxResults", "entities");
