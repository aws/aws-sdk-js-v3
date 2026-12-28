// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetRelationshipsCommand,
  ListAssetRelationshipsCommandInput,
  ListAssetRelationshipsCommandOutput,
} from "../commands/ListAssetRelationshipsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetRelationships: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAssetRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetRelationshipsCommandOutput, NonNullable<ListAssetRelationshipsCommandOutput["assetRelationshipSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAssetRelationshipsCommandInput,
  ListAssetRelationshipsCommandOutput,
  NonNullable<ListAssetRelationshipsCommandOutput["assetRelationshipSummaries"]>[number]
>(IoTSiteWiseClient, ListAssetRelationshipsCommand, "nextToken", "nextToken", "maxResults", "assetRelationshipSummaries");
