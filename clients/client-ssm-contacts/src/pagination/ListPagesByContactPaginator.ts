// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPagesByContactCommand,
  ListPagesByContactCommandInput,
  ListPagesByContactCommandOutput,
} from "../commands/ListPagesByContactCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPagesByContact: (
  config: SSMContactsPaginationConfiguration,
  input: ListPagesByContactCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPagesByContactCommandOutput, NonNullable<ListPagesByContactCommandOutput["Pages"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListPagesByContactCommandInput,
  ListPagesByContactCommandOutput,
  NonNullable<ListPagesByContactCommandOutput["Pages"]>[number]
>(SSMContactsClient, ListPagesByContactCommand, "NextToken", "NextToken", "MaxResults", "Pages");
