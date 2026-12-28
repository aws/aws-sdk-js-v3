// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOriginationNumbersCommand,
  ListOriginationNumbersCommandInput,
  ListOriginationNumbersCommandOutput,
} from "../commands/ListOriginationNumbersCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOriginationNumbers: (
  config: SNSPaginationConfiguration,
  input: ListOriginationNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOriginationNumbersCommandOutput, NonNullable<ListOriginationNumbersCommandOutput["PhoneNumbers"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListOriginationNumbersCommandInput,
  ListOriginationNumbersCommandOutput,
  NonNullable<ListOriginationNumbersCommandOutput["PhoneNumbers"]>[number]
>(SNSClient, ListOriginationNumbersCommand, "NextToken", "NextToken", "MaxResults", "PhoneNumbers");
