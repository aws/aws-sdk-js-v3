// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDecisionEvidenceCommand,
  ListDecisionEvidenceCommandInput,
  ListDecisionEvidenceCommandOutput,
} from "../commands/ListDecisionEvidenceCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDecisionEvidence: (
  config: ContinuumPaginationConfiguration,
  input: ListDecisionEvidenceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDecisionEvidenceCommandOutput, NonNullable<ListDecisionEvidenceCommandOutput["evidence"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListDecisionEvidenceCommandInput,
  ListDecisionEvidenceCommandOutput,
  NonNullable<ListDecisionEvidenceCommandOutput["evidence"]>[number]
>(ContinuumClient, ListDecisionEvidenceCommand, "nextToken", "nextToken", "maxResults", "evidence");
