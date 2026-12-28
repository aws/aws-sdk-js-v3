// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListAcmeDomainValidationsCommand,
  ListAcmeDomainValidationsCommandInput,
  ListAcmeDomainValidationsCommandOutput,
} from "../commands/ListAcmeDomainValidationsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAcmeDomainValidations: (
  config: ACMPaginationConfiguration,
  input: ListAcmeDomainValidationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAcmeDomainValidationsCommandOutput, NonNullable<ListAcmeDomainValidationsCommandOutput["AcmeDomainValidations"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListAcmeDomainValidationsCommandInput,
  ListAcmeDomainValidationsCommandOutput,
  NonNullable<ListAcmeDomainValidationsCommandOutput["AcmeDomainValidations"]>[number]
>(ACMClient, ListAcmeDomainValidationsCommand, "NextToken", "NextToken", "MaxResults", "AcmeDomainValidations");
