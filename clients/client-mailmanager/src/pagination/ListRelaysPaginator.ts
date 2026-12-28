// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRelaysCommand, ListRelaysCommandInput, ListRelaysCommandOutput } from "../commands/ListRelaysCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRelays: (
  config: MailManagerPaginationConfiguration,
  input: ListRelaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRelaysCommandOutput, NonNullable<ListRelaysCommandOutput["Relays"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListRelaysCommandInput,
  ListRelaysCommandOutput,
  NonNullable<ListRelaysCommandOutput["Relays"]>[number]
>(MailManagerClient, ListRelaysCommand, "NextToken", "NextToken", "PageSize", "Relays");
