// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrustAnchorsCommand,
  ListTrustAnchorsCommandInput,
  ListTrustAnchorsCommandOutput,
} from "../commands/ListTrustAnchorsCommand";
import { RolesAnywhereClient } from "../RolesAnywhereClient";
import type { RolesAnywherePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrustAnchors: (
  config: RolesAnywherePaginationConfiguration,
  input: ListTrustAnchorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrustAnchorsCommandOutput, NonNullable<ListTrustAnchorsCommandOutput["trustAnchors"]>[number]> = createPaginator<
  RolesAnywherePaginationConfiguration,
  ListTrustAnchorsCommandInput,
  ListTrustAnchorsCommandOutput,
  NonNullable<ListTrustAnchorsCommandOutput["trustAnchors"]>[number]
>(RolesAnywhereClient, ListTrustAnchorsCommand, "nextToken", "nextToken", "", "trustAnchors");
