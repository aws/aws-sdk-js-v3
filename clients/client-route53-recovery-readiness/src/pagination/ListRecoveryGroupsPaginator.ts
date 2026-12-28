// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecoveryGroupsCommand,
  ListRecoveryGroupsCommandInput,
  ListRecoveryGroupsCommandOutput,
} from "../commands/ListRecoveryGroupsCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecoveryGroups: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: ListRecoveryGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecoveryGroupsCommandOutput, NonNullable<ListRecoveryGroupsCommandOutput["RecoveryGroups"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  ListRecoveryGroupsCommandInput,
  ListRecoveryGroupsCommandOutput,
  NonNullable<ListRecoveryGroupsCommandOutput["RecoveryGroups"]>[number]
>(Route53RecoveryReadinessClient, ListRecoveryGroupsCommand, "NextToken", "NextToken", "MaxResults", "RecoveryGroups");
