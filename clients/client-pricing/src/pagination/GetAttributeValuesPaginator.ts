// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAttributeValuesCommand,
  GetAttributeValuesCommandInput,
  GetAttributeValuesCommandOutput,
} from "../commands/GetAttributeValuesCommand";
import { PricingClient } from "../PricingClient";
import type { PricingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAttributeValues: (
  config: PricingPaginationConfiguration,
  input: GetAttributeValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAttributeValuesCommandOutput, NonNullable<GetAttributeValuesCommandOutput["AttributeValues"]>[number]> = createPaginator<
  PricingPaginationConfiguration,
  GetAttributeValuesCommandInput,
  GetAttributeValuesCommandOutput,
  NonNullable<GetAttributeValuesCommandOutput["AttributeValues"]>[number]
>(PricingClient, GetAttributeValuesCommand, "NextToken", "NextToken", "MaxResults", "AttributeValues");
