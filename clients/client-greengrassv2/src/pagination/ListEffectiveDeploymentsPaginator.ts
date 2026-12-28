// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEffectiveDeploymentsCommand,
  ListEffectiveDeploymentsCommandInput,
  ListEffectiveDeploymentsCommandOutput,
} from "../commands/ListEffectiveDeploymentsCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEffectiveDeployments: (
  config: GreengrassV2PaginationConfiguration,
  input: ListEffectiveDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEffectiveDeploymentsCommandOutput, NonNullable<ListEffectiveDeploymentsCommandOutput["effectiveDeployments"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListEffectiveDeploymentsCommandInput,
  ListEffectiveDeploymentsCommandOutput,
  NonNullable<ListEffectiveDeploymentsCommandOutput["effectiveDeployments"]>[number]
>(GreengrassV2Client, ListEffectiveDeploymentsCommand, "nextToken", "nextToken", "maxResults", "effectiveDeployments");
