// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListDomainAssociationsForAccountCommand,
  ListDomainAssociationsForAccountCommandInput,
  ListDomainAssociationsForAccountCommandOutput,
} from "../commands/ListDomainAssociationsForAccountCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainAssociationsForAccount: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListDomainAssociationsForAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainAssociationsForAccountCommandOutput, NonNullable<ListDomainAssociationsForAccountCommandOutput["DomainAssociations"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListDomainAssociationsForAccountCommandInput,
  ListDomainAssociationsForAccountCommandOutput,
  NonNullable<ListDomainAssociationsForAccountCommandOutput["DomainAssociations"]>[number]
>(AmplifyGen3Client, ListDomainAssociationsForAccountCommand, "NextToken", "NextToken", "MaxResults", "DomainAssociations");
