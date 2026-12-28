// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVersionsCommand,
  ListVersionsCommandInput,
  ListVersionsCommandOutput,
} from "../commands/ListVersionsCommand";
import { MediaConvertClient } from "../MediaConvertClient";
import type { MediaConvertPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVersions: (
  config: MediaConvertPaginationConfiguration,
  input: ListVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVersionsCommandOutput, NonNullable<ListVersionsCommandOutput["Versions"]>[number]> = createPaginator<
  MediaConvertPaginationConfiguration,
  ListVersionsCommandInput,
  ListVersionsCommandOutput,
  NonNullable<ListVersionsCommandOutput["Versions"]>[number]
>(MediaConvertClient, ListVersionsCommand, "NextToken", "NextToken", "MaxResults", "Versions");
