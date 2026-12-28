// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComputationModelResolveToResourcesCommand,
  ListComputationModelResolveToResourcesCommandInput,
  ListComputationModelResolveToResourcesCommandOutput,
} from "../commands/ListComputationModelResolveToResourcesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComputationModelResolveToResources: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListComputationModelResolveToResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputationModelResolveToResourcesCommandOutput, NonNullable<ListComputationModelResolveToResourcesCommandOutput["computationModelResolveToResourceSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListComputationModelResolveToResourcesCommandInput,
  ListComputationModelResolveToResourcesCommandOutput,
  NonNullable<ListComputationModelResolveToResourcesCommandOutput["computationModelResolveToResourceSummaries"]>[number]
>(IoTSiteWiseClient, ListComputationModelResolveToResourcesCommand, "nextToken", "nextToken", "maxResults", "computationModelResolveToResourceSummaries");
