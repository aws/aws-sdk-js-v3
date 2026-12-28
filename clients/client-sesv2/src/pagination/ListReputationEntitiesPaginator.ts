// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReputationEntitiesCommand,
  ListReputationEntitiesCommandInput,
  ListReputationEntitiesCommandOutput,
} from "../commands/ListReputationEntitiesCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReputationEntities: (
  config: SESv2PaginationConfiguration,
  input: ListReputationEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReputationEntitiesCommandOutput, NonNullable<ListReputationEntitiesCommandOutput["ReputationEntities"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListReputationEntitiesCommandInput,
  ListReputationEntitiesCommandOutput,
  NonNullable<ListReputationEntitiesCommandOutput["ReputationEntities"]>[number]
>(SESv2Client, ListReputationEntitiesCommand, "NextToken", "NextToken", "PageSize", "ReputationEntities");
