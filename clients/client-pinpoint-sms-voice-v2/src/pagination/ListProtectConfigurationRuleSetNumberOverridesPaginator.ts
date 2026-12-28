// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProtectConfigurationRuleSetNumberOverridesCommand,
  ListProtectConfigurationRuleSetNumberOverridesCommandInput,
  ListProtectConfigurationRuleSetNumberOverridesCommandOutput,
} from "../commands/ListProtectConfigurationRuleSetNumberOverridesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectConfigurationRuleSetNumberOverrides: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: ListProtectConfigurationRuleSetNumberOverridesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectConfigurationRuleSetNumberOverridesCommandOutput, NonNullable<ListProtectConfigurationRuleSetNumberOverridesCommandOutput["RuleSetNumberOverrides"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  ListProtectConfigurationRuleSetNumberOverridesCommandInput,
  ListProtectConfigurationRuleSetNumberOverridesCommandOutput,
  NonNullable<ListProtectConfigurationRuleSetNumberOverridesCommandOutput["RuleSetNumberOverrides"]>[number]
>(PinpointSMSVoiceV2Client, ListProtectConfigurationRuleSetNumberOverridesCommand, "NextToken", "NextToken", "MaxResults", "RuleSetNumberOverrides");
