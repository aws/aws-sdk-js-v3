// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetEnrollmentStatusesForOrganizationCommand,
  GetEnrollmentStatusesForOrganizationCommandInput,
  GetEnrollmentStatusesForOrganizationCommandOutput,
} from "../commands/GetEnrollmentStatusesForOrganizationCommand";
import { ComputeOptimizerClient } from "../ComputeOptimizerClient";
import type { ComputeOptimizerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetEnrollmentStatusesForOrganization: (
  config: ComputeOptimizerPaginationConfiguration,
  input: GetEnrollmentStatusesForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetEnrollmentStatusesForOrganizationCommandOutput, NonNullable<GetEnrollmentStatusesForOrganizationCommandOutput["accountEnrollmentStatuses"]>[number]> = createPaginator<
  ComputeOptimizerPaginationConfiguration,
  GetEnrollmentStatusesForOrganizationCommandInput,
  GetEnrollmentStatusesForOrganizationCommandOutput,
  NonNullable<GetEnrollmentStatusesForOrganizationCommandOutput["accountEnrollmentStatuses"]>[number]
>(ComputeOptimizerClient, GetEnrollmentStatusesForOrganizationCommand, "nextToken", "nextToken", "maxResults", "accountEnrollmentStatuses");
