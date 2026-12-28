// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEffectivePolicyValidationErrorsCommand,
  ListEffectivePolicyValidationErrorsCommandInput,
  ListEffectivePolicyValidationErrorsCommandOutput,
} from "../commands/ListEffectivePolicyValidationErrorsCommand";
import { OrganizationsClient } from "../OrganizationsClient";
import type { OrganizationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEffectivePolicyValidationErrors: (
  config: OrganizationsPaginationConfiguration,
  input: ListEffectivePolicyValidationErrorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEffectivePolicyValidationErrorsCommandOutput, NonNullable<ListEffectivePolicyValidationErrorsCommandOutput["EffectivePolicyValidationErrors"]>[number]> = createPaginator<
  OrganizationsPaginationConfiguration,
  ListEffectivePolicyValidationErrorsCommandInput,
  ListEffectivePolicyValidationErrorsCommandOutput,
  NonNullable<ListEffectivePolicyValidationErrorsCommandOutput["EffectivePolicyValidationErrors"]>[number]
>(OrganizationsClient, ListEffectivePolicyValidationErrorsCommand, "NextToken", "NextToken", "MaxResults", "EffectivePolicyValidationErrors");
