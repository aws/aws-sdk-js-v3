// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOrganizationConformancePackDetailedStatusCommand,
  GetOrganizationConformancePackDetailedStatusCommandInput,
  GetOrganizationConformancePackDetailedStatusCommandOutput,
} from "../commands/GetOrganizationConformancePackDetailedStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOrganizationConformancePackDetailedStatus: (
  config: ConfigServicePaginationConfiguration,
  input: GetOrganizationConformancePackDetailedStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOrganizationConformancePackDetailedStatusCommandOutput, NonNullable<GetOrganizationConformancePackDetailedStatusCommandOutput["OrganizationConformancePackDetailedStatuses"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetOrganizationConformancePackDetailedStatusCommandInput,
  GetOrganizationConformancePackDetailedStatusCommandOutput,
  NonNullable<GetOrganizationConformancePackDetailedStatusCommandOutput["OrganizationConformancePackDetailedStatuses"]>[number]
>(ConfigServiceClient, GetOrganizationConformancePackDetailedStatusCommand, "NextToken", "NextToken", "Limit", "OrganizationConformancePackDetailedStatuses");
