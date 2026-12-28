// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCrossAccountAuthorizationsCommand,
  ListCrossAccountAuthorizationsCommandInput,
  ListCrossAccountAuthorizationsCommandOutput,
} from "../commands/ListCrossAccountAuthorizationsCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCrossAccountAuthorizations: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: ListCrossAccountAuthorizationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCrossAccountAuthorizationsCommandOutput, NonNullable<ListCrossAccountAuthorizationsCommandOutput["CrossAccountAuthorizations"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  ListCrossAccountAuthorizationsCommandInput,
  ListCrossAccountAuthorizationsCommandOutput,
  NonNullable<ListCrossAccountAuthorizationsCommandOutput["CrossAccountAuthorizations"]>[number]
>(Route53RecoveryReadinessClient, ListCrossAccountAuthorizationsCommand, "NextToken", "NextToken", "MaxResults", "CrossAccountAuthorizations");
