// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLaunchConfigurationTemplatesCommand,
  DescribeLaunchConfigurationTemplatesCommandInput,
  DescribeLaunchConfigurationTemplatesCommandOutput,
} from "../commands/DescribeLaunchConfigurationTemplatesCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLaunchConfigurationTemplates: (
  config: DrsPaginationConfiguration,
  input: DescribeLaunchConfigurationTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLaunchConfigurationTemplatesCommandOutput, NonNullable<DescribeLaunchConfigurationTemplatesCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeLaunchConfigurationTemplatesCommandInput,
  DescribeLaunchConfigurationTemplatesCommandOutput,
  NonNullable<DescribeLaunchConfigurationTemplatesCommandOutput["items"]>[number]
>(DrsClient, DescribeLaunchConfigurationTemplatesCommand, "nextToken", "nextToken", "maxResults", "items");
