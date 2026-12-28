// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListKeysCommand, ListKeysCommandInput, ListKeysCommandOutput } from "../commands/ListKeysCommand";
import { PaymentCryptographyClient } from "../PaymentCryptographyClient";
import type { PaymentCryptographyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeys: (
  config: PaymentCryptographyPaginationConfiguration,
  input: ListKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Keys"]>[number]> = createPaginator<
  PaymentCryptographyPaginationConfiguration,
  ListKeysCommandInput,
  ListKeysCommandOutput,
  NonNullable<ListKeysCommandOutput["Keys"]>[number]
>(PaymentCryptographyClient, ListKeysCommand, "NextToken", "NextToken", "MaxResults", "Keys");
