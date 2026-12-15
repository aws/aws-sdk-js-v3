// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import { ListApiKeysCommand, ListApiKeysCommandInput, ListApiKeysCommandOutput } from "../commands/ListApiKeysCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApiKeys: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListApiKeysCommandInput,
  ...rest: any[]
) => Paginator<ListApiKeysCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListApiKeysCommandInput,
  ListApiKeysCommandOutput
>(AmplifyGen3Client, ListApiKeysCommand, "NextToken", "NextToken", "MaxResults");
