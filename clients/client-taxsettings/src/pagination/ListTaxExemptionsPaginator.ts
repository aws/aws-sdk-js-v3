// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaxExemptionsCommand,
  ListTaxExemptionsCommandInput,
  ListTaxExemptionsCommandOutput,
} from "../commands/ListTaxExemptionsCommand";
import { TaxSettingsClient } from "../TaxSettingsClient";
import type { TaxSettingsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaxExemptions: (
  config: TaxSettingsPaginationConfiguration,
  input: ListTaxExemptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaxExemptionsCommandOutput, [string, Exclude<NonNullable<ListTaxExemptionsCommandOutput["taxExemptionDetailsMap"]>[string], undefined>]> = createPaginator<
  TaxSettingsPaginationConfiguration,
  ListTaxExemptionsCommandInput,
  ListTaxExemptionsCommandOutput,
  [string, Exclude<NonNullable<ListTaxExemptionsCommandOutput["taxExemptionDetailsMap"]>[string], undefined>]
>(TaxSettingsClient, ListTaxExemptionsCommand, "nextToken", "nextToken", "maxResults", "taxExemptionDetailsMap");
