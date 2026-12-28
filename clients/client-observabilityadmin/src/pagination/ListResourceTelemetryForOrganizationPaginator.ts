// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceTelemetryForOrganizationCommand,
  ListResourceTelemetryForOrganizationCommandInput,
  ListResourceTelemetryForOrganizationCommandOutput,
} from "../commands/ListResourceTelemetryForOrganizationCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceTelemetryForOrganization: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListResourceTelemetryForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceTelemetryForOrganizationCommandOutput, NonNullable<ListResourceTelemetryForOrganizationCommandOutput["TelemetryConfigurations"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListResourceTelemetryForOrganizationCommandInput,
  ListResourceTelemetryForOrganizationCommandOutput,
  NonNullable<ListResourceTelemetryForOrganizationCommandOutput["TelemetryConfigurations"]>[number]
>(ObservabilityAdminClient, ListResourceTelemetryForOrganizationCommand, "NextToken", "NextToken", "MaxResults", "TelemetryConfigurations");
