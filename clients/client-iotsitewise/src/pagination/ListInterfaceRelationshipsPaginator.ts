// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInterfaceRelationshipsCommand,
  ListInterfaceRelationshipsCommandInput,
  ListInterfaceRelationshipsCommandOutput,
} from "../commands/ListInterfaceRelationshipsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInterfaceRelationships: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListInterfaceRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInterfaceRelationshipsCommandOutput, NonNullable<ListInterfaceRelationshipsCommandOutput["interfaceRelationshipSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListInterfaceRelationshipsCommandInput,
  ListInterfaceRelationshipsCommandOutput,
  NonNullable<ListInterfaceRelationshipsCommandOutput["interfaceRelationshipSummaries"]>[number]
>(IoTSiteWiseClient, ListInterfaceRelationshipsCommand, "nextToken", "nextToken", "maxResults", "interfaceRelationshipSummaries");
