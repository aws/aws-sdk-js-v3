// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainVerificationsCommand,
  ListDomainVerificationsCommandInput,
  ListDomainVerificationsCommandOutput,
} from "../commands/ListDomainVerificationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainVerifications: (
  config: VPCLatticePaginationConfiguration,
  input: ListDomainVerificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainVerificationsCommandOutput, NonNullable<ListDomainVerificationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListDomainVerificationsCommandInput,
  ListDomainVerificationsCommandOutput,
  NonNullable<ListDomainVerificationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListDomainVerificationsCommand, "nextToken", "nextToken", "maxResults", "items");
