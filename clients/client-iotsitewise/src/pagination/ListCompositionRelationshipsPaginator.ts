// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCompositionRelationshipsCommand,
  ListCompositionRelationshipsCommandInput,
  ListCompositionRelationshipsCommandOutput,
} from "../commands/ListCompositionRelationshipsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCompositionRelationships: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListCompositionRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCompositionRelationshipsCommandOutput, NonNullable<ListCompositionRelationshipsCommandOutput["compositionRelationshipSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListCompositionRelationshipsCommandInput,
  ListCompositionRelationshipsCommandOutput,
  NonNullable<ListCompositionRelationshipsCommandOutput["compositionRelationshipSummaries"]>[number]
>(IoTSiteWiseClient, ListCompositionRelationshipsCommand, "nextToken", "nextToken", "maxResults", "compositionRelationshipSummaries");
