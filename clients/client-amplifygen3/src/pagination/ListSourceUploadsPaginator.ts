// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListSourceUploadsCommand,
  ListSourceUploadsCommandInput,
  ListSourceUploadsCommandOutput,
} from "../commands/ListSourceUploadsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceUploads: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListSourceUploadsCommandInput,
  ...rest: any[]
) => Paginator<ListSourceUploadsCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListSourceUploadsCommandInput,
  ListSourceUploadsCommandOutput
>(AmplifyGen3Client, ListSourceUploadsCommand, "NextToken", "NextToken", "MaxResults");
