// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetReadinessCheckResourceStatusCommand,
  GetReadinessCheckResourceStatusCommandInput,
  GetReadinessCheckResourceStatusCommandOutput,
} from "../commands/GetReadinessCheckResourceStatusCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetReadinessCheckResourceStatus: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: GetReadinessCheckResourceStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetReadinessCheckResourceStatusCommandOutput, NonNullable<GetReadinessCheckResourceStatusCommandOutput["Rules"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  GetReadinessCheckResourceStatusCommandInput,
  GetReadinessCheckResourceStatusCommandOutput,
  NonNullable<GetReadinessCheckResourceStatusCommandOutput["Rules"]>[number]
>(Route53RecoveryReadinessClient, GetReadinessCheckResourceStatusCommand, "NextToken", "NextToken", "MaxResults", "Rules");
