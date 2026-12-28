// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExperimentResolvedTargetsCommand,
  ListExperimentResolvedTargetsCommandInput,
  ListExperimentResolvedTargetsCommandOutput,
} from "../commands/ListExperimentResolvedTargetsCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentResolvedTargets: (
  config: FisPaginationConfiguration,
  input: ListExperimentResolvedTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentResolvedTargetsCommandOutput, NonNullable<ListExperimentResolvedTargetsCommandOutput["resolvedTargets"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListExperimentResolvedTargetsCommandInput,
  ListExperimentResolvedTargetsCommandOutput,
  NonNullable<ListExperimentResolvedTargetsCommandOutput["resolvedTargets"]>[number]
>(FisClient, ListExperimentResolvedTargetsCommand, "nextToken", "nextToken", "maxResults", "resolvedTargets");
