// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoverageCommand,
  ListCoverageCommandInput,
  ListCoverageCommandOutput,
} from "../commands/ListCoverageCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoverage: (
  config: GuardDutyPaginationConfiguration,
  input: ListCoverageCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoverageCommandOutput, NonNullable<ListCoverageCommandOutput["Resources"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListCoverageCommandInput,
  ListCoverageCommandOutput,
  NonNullable<ListCoverageCommandOutput["Resources"]>[number]
>(GuardDutyClient, ListCoverageCommand, "NextToken", "NextToken", "MaxResults", "Resources");
