// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupportPermitsCommand,
  ListSupportPermitsCommandInput,
  ListSupportPermitsCommandOutput,
} from "../commands/ListSupportPermitsCommand";
import { SupportAuthZClient } from "../SupportAuthZClient";
import type { SupportAuthZPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupportPermits: (
  config: SupportAuthZPaginationConfiguration,
  input: ListSupportPermitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupportPermitsCommandOutput, NonNullable<ListSupportPermitsCommandOutput["supportPermits"]>[number]> = createPaginator<
  SupportAuthZPaginationConfiguration,
  ListSupportPermitsCommandInput,
  ListSupportPermitsCommandOutput,
  NonNullable<ListSupportPermitsCommandOutput["supportPermits"]>[number]
>(SupportAuthZClient, ListSupportPermitsCommand, "nextToken", "nextToken", "maxResults", "supportPermits");
