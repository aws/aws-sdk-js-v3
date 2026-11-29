// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListCredentialProvidersCommandOutput> = createPaginator<
  CredentialBrokerControlPaginationConfiguration,
  ListCredentialProvidersCommandInput,
  ListCredentialProvidersCommandOutput
>(CredentialBrokerControlClient, ListCredentialProvidersCommand, "nextToken", "nextToken", "maxResults");
