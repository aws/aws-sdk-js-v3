// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAuditSuppressionsCommand,
  ListAuditSuppressionsCommandInput,
  ListAuditSuppressionsCommandOutput,
} from "../commands/ListAuditSuppressionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAuditSuppressions: (
  config: IoTPaginationConfiguration,
  input: ListAuditSuppressionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAuditSuppressionsCommandOutput, NonNullable<ListAuditSuppressionsCommandOutput["suppressions"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListAuditSuppressionsCommandInput,
  ListAuditSuppressionsCommandOutput,
  NonNullable<ListAuditSuppressionsCommandOutput["suppressions"]>[number]
>(IoTClient, ListAuditSuppressionsCommand, "nextToken", "nextToken", "maxResults", "suppressions");
