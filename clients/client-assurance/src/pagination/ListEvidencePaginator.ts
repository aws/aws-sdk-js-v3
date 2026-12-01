// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListEvidenceCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListEvidenceCommandInput,
  ListEvidenceCommandOutput
>(AssuranceClient, ListEvidenceCommand, "nextToken", "nextToken", "maxResults");
