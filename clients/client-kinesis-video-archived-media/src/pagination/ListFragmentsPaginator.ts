// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFragmentsCommand,
  ListFragmentsCommandInput,
  ListFragmentsCommandOutput,
} from "../commands/ListFragmentsCommand";
import { KinesisVideoArchivedMediaClient } from "../KinesisVideoArchivedMediaClient";
import type { KinesisVideoArchivedMediaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFragments: (
  config: KinesisVideoArchivedMediaPaginationConfiguration,
  input: ListFragmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFragmentsCommandOutput, NonNullable<ListFragmentsCommandOutput["Fragments"]>[number]> = createPaginator<
  KinesisVideoArchivedMediaPaginationConfiguration,
  ListFragmentsCommandInput,
  ListFragmentsCommandOutput,
  NonNullable<ListFragmentsCommandOutput["Fragments"]>[number]
>(KinesisVideoArchivedMediaClient, ListFragmentsCommand, "NextToken", "NextToken", "MaxResults", "Fragments");
