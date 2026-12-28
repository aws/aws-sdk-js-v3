// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSimilarProfilesCommand,
  GetSimilarProfilesCommandInput,
  GetSimilarProfilesCommandOutput,
} from "../commands/GetSimilarProfilesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSimilarProfiles: (
  config: CustomerProfilesPaginationConfiguration,
  input: GetSimilarProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSimilarProfilesCommandOutput, NonNullable<GetSimilarProfilesCommandOutput["ProfileIds"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  GetSimilarProfilesCommandInput,
  GetSimilarProfilesCommandOutput,
  NonNullable<GetSimilarProfilesCommandOutput["ProfileIds"]>[number]
>(CustomerProfilesClient, GetSimilarProfilesCommand, "NextToken", "NextToken", "MaxResults", "ProfileIds");
