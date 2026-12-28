// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListCredentialProviderPoolsCommandOutput, NonNullable<ListCredentialProviderPoolsCommandOutput["items"]>[number]> = createPaginator<
  CredentialBrokerControlPaginationConfiguration,
  ListCredentialProviderPoolsCommandInput,
  ListCredentialProviderPoolsCommandOutput,
  NonNullable<ListCredentialProviderPoolsCommandOutput["items"]>[number]
>(CredentialBrokerControlClient, ListCredentialProviderPoolsCommand, "nextToken", "nextToken", "maxResults", "items");
