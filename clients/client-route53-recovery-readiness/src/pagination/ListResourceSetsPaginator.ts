// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceSetsCommand,
  ListResourceSetsCommandInput,
  ListResourceSetsCommandOutput,
} from "../commands/ListResourceSetsCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceSets: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: ListResourceSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceSetsCommandOutput, NonNullable<ListResourceSetsCommandOutput["ResourceSets"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  ListResourceSetsCommandInput,
  ListResourceSetsCommandOutput,
  NonNullable<ListResourceSetsCommandOutput["ResourceSets"]>[number]
>(Route53RecoveryReadinessClient, ListResourceSetsCommand, "NextToken", "NextToken", "MaxResults", "ResourceSets");
