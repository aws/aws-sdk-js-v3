// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeSigningConfigsCommand,
  ListCodeSigningConfigsCommandInput,
  ListCodeSigningConfigsCommandOutput,
} from "../commands/ListCodeSigningConfigsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeSigningConfigs: (
  config: LambdaPaginationConfiguration,
  input: ListCodeSigningConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeSigningConfigsCommandOutput, NonNullable<ListCodeSigningConfigsCommandOutput["CodeSigningConfigs"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListCodeSigningConfigsCommandInput,
  ListCodeSigningConfigsCommandOutput,
  NonNullable<ListCodeSigningConfigsCommandOutput["CodeSigningConfigs"]>[number]
>(LambdaClient, ListCodeSigningConfigsCommand, "Marker", "NextMarker", "MaxItems", "CodeSigningConfigs");
