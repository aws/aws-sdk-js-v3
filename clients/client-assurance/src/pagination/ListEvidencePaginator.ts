// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListEvidenceCommand,
  ListEvidenceCommandInput,
  ListEvidenceCommandOutput,
} from "../commands/ListEvidenceCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvidence: (
  config: AssurancePaginationConfiguration,
  input: ListEvidenceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvidenceCommandOutput, NonNullable<ListEvidenceCommandOutput["evidence"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListEvidenceCommandInput,
  ListEvidenceCommandOutput,
  NonNullable<ListEvidenceCommandOutput["evidence"]>[number]
>(AssuranceClient, ListEvidenceCommand, "nextToken", "nextToken", "maxResults", "evidence");
