// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomDomainAssociationsCommand,
  ListCustomDomainAssociationsCommandInput,
  ListCustomDomainAssociationsCommandOutput,
} from "../commands/ListCustomDomainAssociationsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomDomainAssociations: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListCustomDomainAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomDomainAssociationsCommandOutput, NonNullable<ListCustomDomainAssociationsCommandOutput["associations"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListCustomDomainAssociationsCommandInput,
  ListCustomDomainAssociationsCommandOutput,
  NonNullable<ListCustomDomainAssociationsCommandOutput["associations"]>[number]
>(RedshiftServerlessClient, ListCustomDomainAssociationsCommand, "nextToken", "nextToken", "maxResults", "associations");
