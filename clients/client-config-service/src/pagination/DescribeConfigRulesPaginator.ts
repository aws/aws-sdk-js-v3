// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConfigRulesCommand,
  DescribeConfigRulesCommandInput,
  DescribeConfigRulesCommandOutput,
} from "../commands/DescribeConfigRulesCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigRules: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConfigRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigRulesCommandOutput, NonNullable<DescribeConfigRulesCommandOutput["ConfigRules"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConfigRulesCommandInput,
  DescribeConfigRulesCommandOutput,
  NonNullable<DescribeConfigRulesCommandOutput["ConfigRules"]>[number]
>(ConfigServiceClient, DescribeConfigRulesCommand, "NextToken", "NextToken", "", "ConfigRules");
