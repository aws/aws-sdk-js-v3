// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListIntegrationTypesCommand,
  ListIntegrationTypesCommandInput,
  ListIntegrationTypesCommandOutput,
} from "../commands/ListIntegrationTypesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrationTypes: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListIntegrationTypesCommandInput,
  ...rest: any[]
) => Paginator<ListIntegrationTypesCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListIntegrationTypesCommandInput,
  ListIntegrationTypesCommandOutput
>(AmplifyGen3Client, ListIntegrationTypesCommand, "NextToken", "NextToken", "MaxResults");
