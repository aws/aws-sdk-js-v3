// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAffectedAccountsForOrganizationCommand,
  DescribeAffectedAccountsForOrganizationCommandInput,
  DescribeAffectedAccountsForOrganizationCommandOutput,
} from "../commands/DescribeAffectedAccountsForOrganizationCommand";
import { HealthClient } from "../HealthClient";
import type { HealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAffectedAccountsForOrganization: (
  config: HealthPaginationConfiguration,
  input: DescribeAffectedAccountsForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAffectedAccountsForOrganizationCommandOutput, NonNullable<DescribeAffectedAccountsForOrganizationCommandOutput["affectedAccounts"]>[number]> = createPaginator<
  HealthPaginationConfiguration,
  DescribeAffectedAccountsForOrganizationCommandInput,
  DescribeAffectedAccountsForOrganizationCommandOutput,
  NonNullable<DescribeAffectedAccountsForOrganizationCommandOutput["affectedAccounts"]>[number]
>(HealthClient, DescribeAffectedAccountsForOrganizationCommand, "nextToken", "nextToken", "maxResults", "affectedAccounts");
