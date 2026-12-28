// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityKeysCommand,
  ListSecurityKeysCommandInput,
  ListSecurityKeysCommandOutput,
} from "../commands/ListSecurityKeysCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityKeys: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityKeysCommandOutput, NonNullable<ListSecurityKeysCommandOutput["SecurityKeys"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityKeysCommandInput,
  ListSecurityKeysCommandOutput,
  NonNullable<ListSecurityKeysCommandOutput["SecurityKeys"]>[number]
>(ConnectClient, ListSecurityKeysCommand, "NextToken", "NextToken", "MaxResults", "SecurityKeys");
