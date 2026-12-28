// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListTrustedAccessProgramsCommand,
  ListTrustedAccessProgramsCommandInput,
  ListTrustedAccessProgramsCommandOutput,
} from "../commands/ListTrustedAccessProgramsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrustedAccessPrograms: (
  config: BedrockPaginationConfiguration,
  input: ListTrustedAccessProgramsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrustedAccessProgramsCommandOutput, NonNullable<ListTrustedAccessProgramsCommandOutput["programSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListTrustedAccessProgramsCommandInput,
  ListTrustedAccessProgramsCommandOutput,
  NonNullable<ListTrustedAccessProgramsCommandOutput["programSummaries"]>[number]
>(BedrockClient, ListTrustedAccessProgramsCommand, "nextToken", "nextToken", "maxResults", "programSummaries");
