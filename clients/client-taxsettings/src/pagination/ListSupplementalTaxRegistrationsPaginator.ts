// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupplementalTaxRegistrationsCommand,
  ListSupplementalTaxRegistrationsCommandInput,
  ListSupplementalTaxRegistrationsCommandOutput,
} from "../commands/ListSupplementalTaxRegistrationsCommand";
import { TaxSettingsClient } from "../TaxSettingsClient";
import type { TaxSettingsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupplementalTaxRegistrations: (
  config: TaxSettingsPaginationConfiguration,
  input: ListSupplementalTaxRegistrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupplementalTaxRegistrationsCommandOutput, NonNullable<ListSupplementalTaxRegistrationsCommandOutput["taxRegistrations"]>[number]> = createPaginator<
  TaxSettingsPaginationConfiguration,
  ListSupplementalTaxRegistrationsCommandInput,
  ListSupplementalTaxRegistrationsCommandOutput,
  NonNullable<ListSupplementalTaxRegistrationsCommandOutput["taxRegistrations"]>[number]
>(TaxSettingsClient, ListSupplementalTaxRegistrationsCommand, "nextToken", "nextToken", "maxResults", "taxRegistrations");
