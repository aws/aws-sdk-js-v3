// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRelationshipsCommand,
  ListRelationshipsCommandInput,
  ListRelationshipsCommandOutput,
} from "../commands/ListRelationshipsCommand";
import { PartnerCentralChannelClient } from "../PartnerCentralChannelClient";
import type { PartnerCentralChannelPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRelationships: (
  config: PartnerCentralChannelPaginationConfiguration,
  input: ListRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRelationshipsCommandOutput, NonNullable<ListRelationshipsCommandOutput["items"]>[number]> = createPaginator<
  PartnerCentralChannelPaginationConfiguration,
  ListRelationshipsCommandInput,
  ListRelationshipsCommandOutput,
  NonNullable<ListRelationshipsCommandOutput["items"]>[number]
>(PartnerCentralChannelClient, ListRelationshipsCommand, "nextToken", "nextToken", "maxResults", "items");
