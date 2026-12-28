// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGlossaryTermsCommand,
  ListGlossaryTermsCommandInput,
  ListGlossaryTermsCommandOutput,
} from "../commands/ListGlossaryTermsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGlossaryTerms: (
  config: GluePaginationConfiguration,
  input: ListGlossaryTermsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGlossaryTermsCommandOutput, NonNullable<ListGlossaryTermsCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListGlossaryTermsCommandInput,
  ListGlossaryTermsCommandOutput,
  NonNullable<ListGlossaryTermsCommandOutput["Items"]>[number]
>(GlueClient, ListGlossaryTermsCommand, "NextToken", "NextToken", "MaxResults", "Items");
