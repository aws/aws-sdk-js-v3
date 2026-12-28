// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOrganizationConfigRuleDetailedStatusCommand,
  GetOrganizationConfigRuleDetailedStatusCommandInput,
  GetOrganizationConfigRuleDetailedStatusCommandOutput,
} from "../commands/GetOrganizationConfigRuleDetailedStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOrganizationConfigRuleDetailedStatus: (
  config: ConfigServicePaginationConfiguration,
  input: GetOrganizationConfigRuleDetailedStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOrganizationConfigRuleDetailedStatusCommandOutput, NonNullable<GetOrganizationConfigRuleDetailedStatusCommandOutput["OrganizationConfigRuleDetailedStatus"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetOrganizationConfigRuleDetailedStatusCommandInput,
  GetOrganizationConfigRuleDetailedStatusCommandOutput,
  NonNullable<GetOrganizationConfigRuleDetailedStatusCommandOutput["OrganizationConfigRuleDetailedStatus"]>[number]
>(ConfigServiceClient, GetOrganizationConfigRuleDetailedStatusCommand, "NextToken", "NextToken", "Limit", "OrganizationConfigRuleDetailedStatus");
