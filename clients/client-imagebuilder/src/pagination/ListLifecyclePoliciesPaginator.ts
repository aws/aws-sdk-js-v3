// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLifecyclePoliciesCommand,
  ListLifecyclePoliciesCommandInput,
  ListLifecyclePoliciesCommandOutput,
} from "../commands/ListLifecyclePoliciesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLifecyclePolicies: (
  config: ImagebuilderPaginationConfiguration,
  input: ListLifecyclePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLifecyclePoliciesCommandOutput, NonNullable<ListLifecyclePoliciesCommandOutput["lifecyclePolicySummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListLifecyclePoliciesCommandInput,
  ListLifecyclePoliciesCommandOutput,
  NonNullable<ListLifecyclePoliciesCommandOutput["lifecyclePolicySummaryList"]>[number]
>(ImagebuilderClient, ListLifecyclePoliciesCommand, "nextToken", "nextToken", "maxResults", "lifecyclePolicySummaryList");
