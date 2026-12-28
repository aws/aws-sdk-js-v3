// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudExadataInfrastructuresCommand,
  ListCloudExadataInfrastructuresCommandInput,
  ListCloudExadataInfrastructuresCommandOutput,
} from "../commands/ListCloudExadataInfrastructuresCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudExadataInfrastructures: (
  config: OdbPaginationConfiguration,
  input: ListCloudExadataInfrastructuresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudExadataInfrastructuresCommandOutput, NonNullable<ListCloudExadataInfrastructuresCommandOutput["cloudExadataInfrastructures"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListCloudExadataInfrastructuresCommandInput,
  ListCloudExadataInfrastructuresCommandOutput,
  NonNullable<ListCloudExadataInfrastructuresCommandOutput["cloudExadataInfrastructures"]>[number]
>(OdbClient, ListCloudExadataInfrastructuresCommand, "nextToken", "nextToken", "maxResults", "cloudExadataInfrastructures");
