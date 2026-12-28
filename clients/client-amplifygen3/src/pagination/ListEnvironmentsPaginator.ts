// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListEnvironmentsCommand,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
} from "../commands/ListEnvironmentsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironments: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
  NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]
>(AmplifyGen3Client, ListEnvironmentsCommand, "NextToken", "NextToken", "MaxResults", "Environments");
