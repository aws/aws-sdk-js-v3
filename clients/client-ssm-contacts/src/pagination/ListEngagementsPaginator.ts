// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEngagementsCommand,
  ListEngagementsCommandInput,
  ListEngagementsCommandOutput,
} from "../commands/ListEngagementsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEngagements: (
  config: SSMContactsPaginationConfiguration,
  input: ListEngagementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEngagementsCommandOutput, NonNullable<ListEngagementsCommandOutput["Engagements"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListEngagementsCommandInput,
  ListEngagementsCommandOutput,
  NonNullable<ListEngagementsCommandOutput["Engagements"]>[number]
>(SSMContactsClient, ListEngagementsCommand, "NextToken", "NextToken", "MaxResults", "Engagements");
