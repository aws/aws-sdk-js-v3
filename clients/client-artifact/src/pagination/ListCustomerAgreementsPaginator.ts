// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ArtifactClient } from "../ArtifactClient";
import {
  ListCustomerAgreementsCommand,
  ListCustomerAgreementsCommandInput,
  ListCustomerAgreementsCommandOutput,
} from "../commands/ListCustomerAgreementsCommand";
import type { ArtifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomerAgreements: (
  config: ArtifactPaginationConfiguration,
  input: ListCustomerAgreementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomerAgreementsCommandOutput, NonNullable<ListCustomerAgreementsCommandOutput["customerAgreements"]>[number]> = createPaginator<
  ArtifactPaginationConfiguration,
  ListCustomerAgreementsCommandInput,
  ListCustomerAgreementsCommandOutput,
  NonNullable<ListCustomerAgreementsCommandOutput["customerAgreements"]>[number]
>(ArtifactClient, ListCustomerAgreementsCommand, "nextToken", "nextToken", "maxResults", "customerAgreements");
