// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListDomainAssociationsForAppCommand,
  ListDomainAssociationsForAppCommandInput,
  ListDomainAssociationsForAppCommandOutput,
} from "../commands/ListDomainAssociationsForAppCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainAssociationsForApp: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListDomainAssociationsForAppCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainAssociationsForAppCommandOutput, NonNullable<ListDomainAssociationsForAppCommandOutput["DomainAssociations"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListDomainAssociationsForAppCommandInput,
  ListDomainAssociationsForAppCommandOutput,
  NonNullable<ListDomainAssociationsForAppCommandOutput["DomainAssociations"]>[number]
>(AmplifyGen3Client, ListDomainAssociationsForAppCommand, "NextToken", "NextToken", "MaxResults", "DomainAssociations");
