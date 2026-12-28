// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPackagingConfigurationsCommand,
  ListPackagingConfigurationsCommandInput,
  ListPackagingConfigurationsCommandOutput,
} from "../commands/ListPackagingConfigurationsCommand";
import { MediaPackageVodClient } from "../MediaPackageVodClient";
import type { MediaPackageVodPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackagingConfigurations: (
  config: MediaPackageVodPaginationConfiguration,
  input: ListPackagingConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackagingConfigurationsCommandOutput, NonNullable<ListPackagingConfigurationsCommandOutput["PackagingConfigurations"]>[number]> = createPaginator<
  MediaPackageVodPaginationConfiguration,
  ListPackagingConfigurationsCommandInput,
  ListPackagingConfigurationsCommandOutput,
  NonNullable<ListPackagingConfigurationsCommandOutput["PackagingConfigurations"]>[number]
>(MediaPackageVodClient, ListPackagingConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "PackagingConfigurations");
