// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLaunchConfigurationTemplatesCommand,
  DescribeLaunchConfigurationTemplatesCommandInput,
  DescribeLaunchConfigurationTemplatesCommandOutput,
} from "../commands/DescribeLaunchConfigurationTemplatesCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLaunchConfigurationTemplates: (
  config: MgnPaginationConfiguration,
  input: DescribeLaunchConfigurationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLaunchConfigurationTemplatesCommandOutput, NonNullable<DescribeLaunchConfigurationTemplatesCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  DescribeLaunchConfigurationTemplatesCommandInput,
  DescribeLaunchConfigurationTemplatesCommandOutput,
  NonNullable<DescribeLaunchConfigurationTemplatesCommandOutput["items"]>[number]
>(MgnClient, DescribeLaunchConfigurationTemplatesCommand, "nextToken", "nextToken", "maxResults", "items");
