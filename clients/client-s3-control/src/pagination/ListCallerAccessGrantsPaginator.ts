// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCallerAccessGrantsCommand,
  ListCallerAccessGrantsCommandInput,
  ListCallerAccessGrantsCommandOutput,
} from "../commands/ListCallerAccessGrantsCommand";
import { S3ControlClient } from "../S3ControlClient";
import type { S3ControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCallerAccessGrants: (
  config: S3ControlPaginationConfiguration,
  input: ListCallerAccessGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCallerAccessGrantsCommandOutput, NonNullable<ListCallerAccessGrantsCommandOutput["CallerAccessGrantsList"]>[number]> = createPaginator<
  S3ControlPaginationConfiguration,
  ListCallerAccessGrantsCommandInput,
  ListCallerAccessGrantsCommandOutput,
  NonNullable<ListCallerAccessGrantsCommandOutput["CallerAccessGrantsList"]>[number]
>(S3ControlClient, ListCallerAccessGrantsCommand, "NextToken", "NextToken", "MaxResults", "CallerAccessGrantsList");
