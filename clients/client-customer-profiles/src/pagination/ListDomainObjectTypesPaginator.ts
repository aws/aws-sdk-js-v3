// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDomainObjectTypesCommand,
  ListDomainObjectTypesCommandInput,
  ListDomainObjectTypesCommandOutput,
} from "../commands/ListDomainObjectTypesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainObjectTypes: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListDomainObjectTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainObjectTypesCommandOutput, NonNullable<ListDomainObjectTypesCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListDomainObjectTypesCommandInput,
  ListDomainObjectTypesCommandOutput,
  NonNullable<ListDomainObjectTypesCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListDomainObjectTypesCommand, "NextToken", "NextToken", "MaxResults", "Items");
