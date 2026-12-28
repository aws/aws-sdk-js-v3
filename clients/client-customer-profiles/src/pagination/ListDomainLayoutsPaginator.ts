// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainLayoutsCommand,
  ListDomainLayoutsCommandInput,
  ListDomainLayoutsCommandOutput,
} from "../commands/ListDomainLayoutsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainLayouts: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListDomainLayoutsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainLayoutsCommandOutput, NonNullable<ListDomainLayoutsCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListDomainLayoutsCommandInput,
  ListDomainLayoutsCommandOutput,
  NonNullable<ListDomainLayoutsCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListDomainLayoutsCommand, "NextToken", "NextToken", "MaxResults", "Items");
