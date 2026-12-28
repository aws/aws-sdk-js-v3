// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCredentialProvidersCommand,
  ListCredentialProvidersCommandInput,
  ListCredentialProvidersCommandOutput,
} from "../commands/ListCredentialProvidersCommand";
import { CredentialBrokerControlClient } from "../CredentialBrokerControlClient";
import type { CredentialBrokerControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCredentialProviders: (
  config: CredentialBrokerControlPaginationConfiguration,
  input: ListCredentialProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCredentialProvidersCommandOutput, NonNullable<ListCredentialProvidersCommandOutput["items"]>[number]> = createPaginator<
  CredentialBrokerControlPaginationConfiguration,
  ListCredentialProvidersCommandInput,
  ListCredentialProvidersCommandOutput,
  NonNullable<ListCredentialProvidersCommandOutput["items"]>[number]
>(CredentialBrokerControlClient, ListCredentialProvidersCommand, "nextToken", "nextToken", "maxResults", "items");
