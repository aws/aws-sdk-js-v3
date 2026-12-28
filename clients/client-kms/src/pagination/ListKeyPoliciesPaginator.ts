// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKeyPoliciesCommand,
  ListKeyPoliciesCommandInput,
  ListKeyPoliciesCommandOutput,
} from "../commands/ListKeyPoliciesCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeyPolicies: (
  config: KMSPaginationConfiguration,
  input: ListKeyPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeyPoliciesCommandOutput, NonNullable<ListKeyPoliciesCommandOutput["PolicyNames"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListKeyPoliciesCommandInput,
  ListKeyPoliciesCommandOutput,
  NonNullable<ListKeyPoliciesCommandOutput["PolicyNames"]>[number]
>(KMSClient, ListKeyPoliciesCommand, "Marker", "NextMarker", "Limit", "PolicyNames");
