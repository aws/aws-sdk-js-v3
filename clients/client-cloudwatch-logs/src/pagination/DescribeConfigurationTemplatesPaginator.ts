// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeConfigurationTemplatesCommand,
  DescribeConfigurationTemplatesCommandInput,
  DescribeConfigurationTemplatesCommandOutput,
} from "../commands/DescribeConfigurationTemplatesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigurationTemplates: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeConfigurationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigurationTemplatesCommandOutput, NonNullable<DescribeConfigurationTemplatesCommandOutput["configurationTemplates"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeConfigurationTemplatesCommandInput,
  DescribeConfigurationTemplatesCommandOutput,
  NonNullable<DescribeConfigurationTemplatesCommandOutput["configurationTemplates"]>[number]
>(CloudWatchLogsClient, DescribeConfigurationTemplatesCommand, "nextToken", "nextToken", "limit", "configurationTemplates");
