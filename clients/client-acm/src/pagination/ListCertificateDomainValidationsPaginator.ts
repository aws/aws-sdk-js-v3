// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListCertificateDomainValidationsCommand,
  ListCertificateDomainValidationsCommandInput,
  ListCertificateDomainValidationsCommandOutput,
} from "../commands/ListCertificateDomainValidationsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateDomainValidations: (
  config: ACMPaginationConfiguration,
  input: ListCertificateDomainValidationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificateDomainValidationsCommandOutput, NonNullable<ListCertificateDomainValidationsCommandOutput["DomainValidationSummaryList"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListCertificateDomainValidationsCommandInput,
  ListCertificateDomainValidationsCommandOutput,
  NonNullable<ListCertificateDomainValidationsCommandOutput["DomainValidationSummaryList"]>[number]
>(ACMClient, ListCertificateDomainValidationsCommand, "NextToken", "NextToken", "MaxItems", "DomainValidationSummaryList");
