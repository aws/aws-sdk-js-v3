// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListEvidenceAnnotationsCommand,
  ListEvidenceAnnotationsCommandInput,
  ListEvidenceAnnotationsCommandOutput,
} from "../commands/ListEvidenceAnnotationsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvidenceAnnotations: (
  config: AssurancePaginationConfiguration,
  input: ListEvidenceAnnotationsCommandInput,
  ...rest: any[]
) => Paginator<ListEvidenceAnnotationsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListEvidenceAnnotationsCommandInput,
  ListEvidenceAnnotationsCommandOutput
>(AssuranceClient, ListEvidenceAnnotationsCommand, "nextToken", "nextToken", "maxResults");
