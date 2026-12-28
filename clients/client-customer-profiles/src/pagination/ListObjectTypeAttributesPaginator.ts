// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListObjectTypeAttributesCommand,
  ListObjectTypeAttributesCommandInput,
  ListObjectTypeAttributesCommandOutput,
} from "../commands/ListObjectTypeAttributesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListObjectTypeAttributes: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListObjectTypeAttributesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListObjectTypeAttributesCommandOutput, NonNullable<ListObjectTypeAttributesCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListObjectTypeAttributesCommandInput,
  ListObjectTypeAttributesCommandOutput,
  NonNullable<ListObjectTypeAttributesCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListObjectTypeAttributesCommand, "NextToken", "NextToken", "MaxResults", "Items");
