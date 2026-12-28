// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountLinksCommand,
  ListAccountLinksCommandInput,
  ListAccountLinksCommandOutput,
} from "../commands/ListAccountLinksCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountLinks: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAccountLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountLinksCommandOutput, NonNullable<ListAccountLinksCommandOutput["AccountLinks"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAccountLinksCommandInput,
  ListAccountLinksCommandOutput,
  NonNullable<ListAccountLinksCommandOutput["AccountLinks"]>[number]
>(WorkSpacesClient, ListAccountLinksCommand, "NextToken", "NextToken", "MaxResults", "AccountLinks");
