// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRelatedResourcesForAuditFindingCommand,
  ListRelatedResourcesForAuditFindingCommandInput,
  ListRelatedResourcesForAuditFindingCommandOutput,
} from "../commands/ListRelatedResourcesForAuditFindingCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRelatedResourcesForAuditFinding: (
  config: IoTPaginationConfiguration,
  input: ListRelatedResourcesForAuditFindingCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRelatedResourcesForAuditFindingCommandOutput, NonNullable<ListRelatedResourcesForAuditFindingCommandOutput["relatedResources"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListRelatedResourcesForAuditFindingCommandInput,
  ListRelatedResourcesForAuditFindingCommandOutput,
  NonNullable<ListRelatedResourcesForAuditFindingCommandOutput["relatedResources"]>[number]
>(IoTClient, ListRelatedResourcesForAuditFindingCommand, "nextToken", "nextToken", "maxResults", "relatedResources");
