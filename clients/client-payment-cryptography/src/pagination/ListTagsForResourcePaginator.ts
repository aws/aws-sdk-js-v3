// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "../commands/ListTagsForResourceCommand";
import { PaymentCryptographyClient } from "../PaymentCryptographyClient";
import type { PaymentCryptographyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagsForResource: (
  config: PaymentCryptographyPaginationConfiguration,
  input: ListTagsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]> = createPaginator<
  PaymentCryptographyPaginationConfiguration,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
  NonNullable<ListTagsForResourceCommandOutput["Tags"]>[number]
>(PaymentCryptographyClient, ListTagsForResourceCommand, "NextToken", "NextToken", "MaxResults", "Tags");
