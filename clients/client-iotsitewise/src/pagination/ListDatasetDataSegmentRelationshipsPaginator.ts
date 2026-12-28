// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetDataSegmentRelationshipsCommand,
  ListDatasetDataSegmentRelationshipsCommandInput,
  ListDatasetDataSegmentRelationshipsCommandOutput,
} from "../commands/ListDatasetDataSegmentRelationshipsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetDataSegmentRelationships: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListDatasetDataSegmentRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetDataSegmentRelationshipsCommandOutput, NonNullable<ListDatasetDataSegmentRelationshipsCommandOutput["dataSegmentRelationshipSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListDatasetDataSegmentRelationshipsCommandInput,
  ListDatasetDataSegmentRelationshipsCommandOutput,
  NonNullable<ListDatasetDataSegmentRelationshipsCommandOutput["dataSegmentRelationshipSummaries"]>[number]
>(IoTSiteWiseClient, ListDatasetDataSegmentRelationshipsCommand, "nextToken", "nextToken", "maxResults", "dataSegmentRelationshipSummaries");
