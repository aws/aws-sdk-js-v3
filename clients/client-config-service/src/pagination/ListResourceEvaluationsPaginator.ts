// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceEvaluationsCommand,
  ListResourceEvaluationsCommandInput,
  ListResourceEvaluationsCommandOutput,
} from "../commands/ListResourceEvaluationsCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceEvaluations: (
  config: ConfigServicePaginationConfiguration,
  input: ListResourceEvaluationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceEvaluationsCommandOutput, NonNullable<ListResourceEvaluationsCommandOutput["ResourceEvaluations"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  ListResourceEvaluationsCommandInput,
  ListResourceEvaluationsCommandOutput,
  NonNullable<ListResourceEvaluationsCommandOutput["ResourceEvaluations"]>[number]
>(ConfigServiceClient, ListResourceEvaluationsCommand, "NextToken", "NextToken", "Limit", "ResourceEvaluations");
