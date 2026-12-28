// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListEnforcedGuardrailsConfigurationCommand,
  ListEnforcedGuardrailsConfigurationCommandInput,
  ListEnforcedGuardrailsConfigurationCommandOutput,
} from "../commands/ListEnforcedGuardrailsConfigurationCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnforcedGuardrailsConfiguration: (
  config: BedrockPaginationConfiguration,
  input: ListEnforcedGuardrailsConfigurationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnforcedGuardrailsConfigurationCommandOutput, NonNullable<ListEnforcedGuardrailsConfigurationCommandOutput["guardrailsConfig"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListEnforcedGuardrailsConfigurationCommandInput,
  ListEnforcedGuardrailsConfigurationCommandOutput,
  NonNullable<ListEnforcedGuardrailsConfigurationCommandOutput["guardrailsConfig"]>[number]
>(BedrockClient, ListEnforcedGuardrailsConfigurationCommand, "nextToken", "nextToken", "", "guardrailsConfig");
