// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMappedResourceConfigurationCommand,
  DescribeMappedResourceConfigurationCommandInput,
  DescribeMappedResourceConfigurationCommandOutput,
} from "../commands/DescribeMappedResourceConfigurationCommand";
import { KinesisVideoClient } from "../KinesisVideoClient";
import type { KinesisVideoPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMappedResourceConfiguration: (
  config: KinesisVideoPaginationConfiguration,
  input: DescribeMappedResourceConfigurationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMappedResourceConfigurationCommandOutput, NonNullable<DescribeMappedResourceConfigurationCommandOutput["MappedResourceConfigurationList"]>[number]> = createPaginator<
  KinesisVideoPaginationConfiguration,
  DescribeMappedResourceConfigurationCommandInput,
  DescribeMappedResourceConfigurationCommandOutput,
  NonNullable<DescribeMappedResourceConfigurationCommandOutput["MappedResourceConfigurationList"]>[number]
>(KinesisVideoClient, DescribeMappedResourceConfigurationCommand, "NextToken", "NextToken", "MaxResults", "MappedResourceConfigurationList");
