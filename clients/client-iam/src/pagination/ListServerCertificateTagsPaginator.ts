// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServerCertificateTagsCommand,
  ListServerCertificateTagsCommandInput,
  ListServerCertificateTagsCommandOutput,
} from "../commands/ListServerCertificateTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServerCertificateTags: (
  config: IAMPaginationConfiguration,
  input: ListServerCertificateTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServerCertificateTagsCommandOutput, NonNullable<ListServerCertificateTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListServerCertificateTagsCommandInput,
  ListServerCertificateTagsCommandOutput,
  NonNullable<ListServerCertificateTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListServerCertificateTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
