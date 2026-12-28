// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPaymentCredentialProvidersCommand,
  ListPaymentCredentialProvidersCommandInput,
  ListPaymentCredentialProvidersCommandOutput,
} from "../commands/ListPaymentCredentialProvidersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentCredentialProviders: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPaymentCredentialProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentCredentialProvidersCommandOutput, NonNullable<ListPaymentCredentialProvidersCommandOutput["credentialProviders"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPaymentCredentialProvidersCommandInput,
  ListPaymentCredentialProvidersCommandOutput,
  NonNullable<ListPaymentCredentialProvidersCommandOutput["credentialProviders"]>[number]
>(BedrockAgentCoreControlClient, ListPaymentCredentialProvidersCommand, "nextToken", "nextToken", "maxResults", "credentialProviders");
