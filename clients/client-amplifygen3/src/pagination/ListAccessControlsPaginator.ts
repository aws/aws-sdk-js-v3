// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListAccessControlsCommand,
  ListAccessControlsCommandInput,
  ListAccessControlsCommandOutput,
} from "../commands/ListAccessControlsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessControls: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListAccessControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessControlsCommandOutput, NonNullable<ListAccessControlsCommandOutput["AccessControls"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListAccessControlsCommandInput,
  ListAccessControlsCommandOutput,
  NonNullable<ListAccessControlsCommandOutput["AccessControls"]>[number]
>(AmplifyGen3Client, ListAccessControlsCommand, "NextToken", "NextToken", "MaxResults", "AccessControls");
