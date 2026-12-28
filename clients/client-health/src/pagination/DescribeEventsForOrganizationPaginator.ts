// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsForOrganizationCommand,
  DescribeEventsForOrganizationCommandInput,
  DescribeEventsForOrganizationCommandOutput,
} from "../commands/DescribeEventsForOrganizationCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventsForOrganization: (
  config: HealthPaginationConfiguration,
  input: DescribeEventsForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsForOrganizationCommandOutput, NonNullable<DescribeEventsForOrganizationCommandOutput["events"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeEventsForOrganizationCommandInput,
  DescribeEventsForOrganizationCommandOutput,
  NonNullable<DescribeEventsForOrganizationCommandOutput["events"]>[number]
>(HealthClient, DescribeEventsForOrganizationCommand, "nextToken", "nextToken", "maxResults", "events");
