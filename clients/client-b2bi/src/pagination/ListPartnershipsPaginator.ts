// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { B2biClient } from "../B2biClient";
import {
  ListPartnershipsCommand,
  ListPartnershipsCommandInput,
  ListPartnershipsCommandOutput,
} from "../commands/ListPartnershipsCommand";
import type { B2biPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPartnerships: (
  config: B2biPaginationConfiguration,
  input: ListPartnershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartnershipsCommandOutput, NonNullable<ListPartnershipsCommandOutput["partnerships"]>[number]> = createPaginator<
  B2biPaginationConfiguration,
  ListPartnershipsCommandInput,
  ListPartnershipsCommandOutput,
  NonNullable<ListPartnershipsCommandOutput["partnerships"]>[number]
>(B2biClient, ListPartnershipsCommand, "nextToken", "nextToken", "maxResults", "partnerships");
