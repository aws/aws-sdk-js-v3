// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationRecordersCommand,
  ListConfigurationRecordersCommandInput,
  ListConfigurationRecordersCommandOutput,
} from "../commands/ListConfigurationRecordersCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationRecorders: (
  config: ConfigServicePaginationConfiguration,
  input: ListConfigurationRecordersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationRecordersCommandOutput, NonNullable<ListConfigurationRecordersCommandOutput["ConfigurationRecorderSummaries"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  ListConfigurationRecordersCommandInput,
  ListConfigurationRecordersCommandOutput,
  NonNullable<ListConfigurationRecordersCommandOutput["ConfigurationRecorderSummaries"]>[number]
>(ConfigServiceClient, ListConfigurationRecordersCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationRecorderSummaries");
