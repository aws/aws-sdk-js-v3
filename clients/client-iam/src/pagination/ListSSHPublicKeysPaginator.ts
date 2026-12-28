// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSSHPublicKeysCommand,
  ListSSHPublicKeysCommandInput,
  ListSSHPublicKeysCommandOutput,
} from "../commands/ListSSHPublicKeysCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSSHPublicKeys: (
  config: IAMPaginationConfiguration,
  input: ListSSHPublicKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSSHPublicKeysCommandOutput, NonNullable<ListSSHPublicKeysCommandOutput["SSHPublicKeys"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListSSHPublicKeysCommandInput,
  ListSSHPublicKeysCommandOutput,
  NonNullable<ListSSHPublicKeysCommandOutput["SSHPublicKeys"]>[number]
>(IAMClient, ListSSHPublicKeysCommand, "Marker", "Marker", "MaxItems", "SSHPublicKeys");
