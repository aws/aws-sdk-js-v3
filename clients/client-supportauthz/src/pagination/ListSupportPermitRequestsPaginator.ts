// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupportPermitRequestsCommand,
  ListSupportPermitRequestsCommandInput,
  ListSupportPermitRequestsCommandOutput,
} from "../commands/ListSupportPermitRequestsCommand";
import { SupportAuthZClient } from "../SupportAuthZClient";
import type { SupportAuthZPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupportPermitRequests: (
  config: SupportAuthZPaginationConfiguration,
  input: ListSupportPermitRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupportPermitRequestsCommandOutput, NonNullable<ListSupportPermitRequestsCommandOutput["supportPermitRequests"]>[number]> = createPaginator<
  SupportAuthZPaginationConfiguration,
  ListSupportPermitRequestsCommandInput,
  ListSupportPermitRequestsCommandOutput,
  NonNullable<ListSupportPermitRequestsCommandOutput["supportPermitRequests"]>[number]
>(SupportAuthZClient, ListSupportPermitRequestsCommand, "nextToken", "nextToken", "maxResults", "supportPermitRequests");
