// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListGeneratedTemplatesCommand,
  ListGeneratedTemplatesCommandInput,
  ListGeneratedTemplatesCommandOutput,
} from "../commands/ListGeneratedTemplatesCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGeneratedTemplates: (
  config: CloudFormationPaginationConfiguration,
  input: ListGeneratedTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGeneratedTemplatesCommandOutput, NonNullable<ListGeneratedTemplatesCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListGeneratedTemplatesCommandInput,
  ListGeneratedTemplatesCommandOutput,
  NonNullable<ListGeneratedTemplatesCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListGeneratedTemplatesCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
