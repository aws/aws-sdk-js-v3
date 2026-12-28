// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListEvidenceAnnotationsCommandOutput, NonNullable<ListEvidenceAnnotationsCommandOutput["annotations"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListEvidenceAnnotationsCommandInput,
  ListEvidenceAnnotationsCommandOutput,
  NonNullable<ListEvidenceAnnotationsCommandOutput["annotations"]>[number]
>(AssuranceClient, ListEvidenceAnnotationsCommand, "nextToken", "nextToken", "maxResults", "annotations");
