// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaxRegistrationsCommand,
  ListTaxRegistrationsCommandInput,
  ListTaxRegistrationsCommandOutput,
} from "../commands/ListTaxRegistrationsCommand";
import { TaxSettingsClient } from "../TaxSettingsClient";
import type { TaxSettingsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaxRegistrations: (
  config: TaxSettingsPaginationConfiguration,
  input: ListTaxRegistrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaxRegistrationsCommandOutput, NonNullable<ListTaxRegistrationsCommandOutput["accountDetails"]>[number]> = createPaginator<
  TaxSettingsPaginationConfiguration,
  ListTaxRegistrationsCommandInput,
  ListTaxRegistrationsCommandOutput,
  NonNullable<ListTaxRegistrationsCommandOutput["accountDetails"]>[number]
>(TaxSettingsClient, ListTaxRegistrationsCommand, "nextToken", "nextToken", "maxResults", "accountDetails");
