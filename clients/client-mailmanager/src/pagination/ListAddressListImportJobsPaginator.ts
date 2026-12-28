// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAddressListImportJobsCommand,
  ListAddressListImportJobsCommandInput,
  ListAddressListImportJobsCommandOutput,
} from "../commands/ListAddressListImportJobsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAddressListImportJobs: (
  config: MailManagerPaginationConfiguration,
  input: ListAddressListImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAddressListImportJobsCommandOutput, NonNullable<ListAddressListImportJobsCommandOutput["ImportJobs"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListAddressListImportJobsCommandInput,
  ListAddressListImportJobsCommandOutput,
  NonNullable<ListAddressListImportJobsCommandOutput["ImportJobs"]>[number]
>(MailManagerClient, ListAddressListImportJobsCommand, "NextToken", "NextToken", "PageSize", "ImportJobs");
