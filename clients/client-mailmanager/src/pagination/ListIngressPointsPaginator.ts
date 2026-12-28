// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngressPointsCommand,
  ListIngressPointsCommandInput,
  ListIngressPointsCommandOutput,
} from "../commands/ListIngressPointsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngressPoints: (
  config: MailManagerPaginationConfiguration,
  input: ListIngressPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngressPointsCommandOutput, NonNullable<ListIngressPointsCommandOutput["IngressPoints"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListIngressPointsCommandInput,
  ListIngressPointsCommandOutput,
  NonNullable<ListIngressPointsCommandOutput["IngressPoints"]>[number]
>(MailManagerClient, ListIngressPointsCommand, "NextToken", "NextToken", "PageSize", "IngressPoints");
