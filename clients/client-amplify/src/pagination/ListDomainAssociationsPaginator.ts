// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyClient } from "../AmplifyClient";
import {
  ListDomainAssociationsCommand,
  ListDomainAssociationsCommandInput,
  ListDomainAssociationsCommandOutput,
} from "../commands/ListDomainAssociationsCommand";
import type { AmplifyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainAssociations: (
  config: AmplifyPaginationConfiguration,
  input: ListDomainAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainAssociationsCommandOutput, NonNullable<ListDomainAssociationsCommandOutput["domainAssociations"]>[number]> = createPaginator<
  AmplifyPaginationConfiguration,
  ListDomainAssociationsCommandInput,
  ListDomainAssociationsCommandOutput,
  NonNullable<ListDomainAssociationsCommandOutput["domainAssociations"]>[number]
>(AmplifyClient, ListDomainAssociationsCommand, "nextToken", "nextToken", "maxResults", "domainAssociations");
