// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListGuardrailsCommand,
  ListGuardrailsCommandInput,
  ListGuardrailsCommandOutput,
} from "../commands/ListGuardrailsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGuardrails: (
  config: BedrockPaginationConfiguration,
  input: ListGuardrailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGuardrailsCommandOutput, NonNullable<ListGuardrailsCommandOutput["guardrails"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListGuardrailsCommandInput,
  ListGuardrailsCommandOutput,
  NonNullable<ListGuardrailsCommandOutput["guardrails"]>[number]
>(BedrockClient, ListGuardrailsCommand, "nextToken", "nextToken", "maxResults", "guardrails");
