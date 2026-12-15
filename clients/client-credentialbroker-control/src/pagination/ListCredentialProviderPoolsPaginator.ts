// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListCredentialProviderPoolsCommand,
  ListCredentialProviderPoolsCommandInput,
  ListCredentialProviderPoolsCommandOutput,
} from "../commands/ListCredentialProviderPoolsCommand";
import { CredentialBrokerControlClient } from "../CredentialBrokerControlClient";
import type { CredentialBrokerControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCredentialProviderPools: (
  config: CredentialBrokerControlPaginationConfiguration,
  input: ListCredentialProviderPoolsCommandInput,
  ...rest: any[]
) => Paginator<ListCredentialProviderPoolsCommandOutput> = createPaginator<
  CredentialBrokerControlPaginationConfiguration,
  ListCredentialProviderPoolsCommandInput,
  ListCredentialProviderPoolsCommandOutput
>(CredentialBrokerControlClient, ListCredentialProviderPoolsCommand, "nextToken", "nextToken", "maxResults");
