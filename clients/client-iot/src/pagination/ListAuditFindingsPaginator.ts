// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuditFindingsCommand,
  ListAuditFindingsCommandInput,
  ListAuditFindingsCommandOutput,
} from "../commands/ListAuditFindingsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuditFindings: (
  config: IoTPaginationConfiguration,
  input: ListAuditFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuditFindingsCommandOutput, NonNullable<ListAuditFindingsCommandOutput["findings"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuditFindingsCommandInput,
  ListAuditFindingsCommandOutput,
  NonNullable<ListAuditFindingsCommandOutput["findings"]>[number]
>(IoTClient, ListAuditFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
