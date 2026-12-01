// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDecisionEvidenceCommandOutput> = createPaginator<
  ContinuumPaginationConfiguration,
  ListDecisionEvidenceCommandInput,
  ListDecisionEvidenceCommandOutput
>(ContinuumClient, ListDecisionEvidenceCommand, "nextToken", "nextToken", "maxResults");
