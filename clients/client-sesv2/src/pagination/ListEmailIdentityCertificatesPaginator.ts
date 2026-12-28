// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEmailIdentityCertificatesCommand,
  ListEmailIdentityCertificatesCommandInput,
  ListEmailIdentityCertificatesCommandOutput,
} from "../commands/ListEmailIdentityCertificatesCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEmailIdentityCertificates: (
  config: SESv2PaginationConfiguration,
  input: ListEmailIdentityCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEmailIdentityCertificatesCommandOutput, NonNullable<ListEmailIdentityCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListEmailIdentityCertificatesCommandInput,
  ListEmailIdentityCertificatesCommandOutput,
  NonNullable<ListEmailIdentityCertificatesCommandOutput["Certificates"]>[number]
>(SESv2Client, ListEmailIdentityCertificatesCommand, "NextToken", "NextToken", "PageSize", "Certificates");
