// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions, MetricsRecorder as __MetricsRecorder } from "@smithy/types";

import {
  type GetSpendSummaryCommandInput,
  type GetSpendSummaryCommandOutput,
  GetSpendSummaryCommand,
} from "./commands/GetSpendSummaryCommand";
import { StartupsClient } from "./StartupsClient";

const commands = {
  GetSpendSummaryCommand,
};

/**
 * @public
 */
export interface StartupsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Startups {
  /**
   * @see {@link GetSpendSummaryCommand}
   */
  getSpendSummary(): Promise<GetSpendSummaryCommandOutput>;
  getSpendSummary(
    args: GetSpendSummaryCommandInput,
    options?: StartupsRequestOptions
  ): Promise<GetSpendSummaryCommandOutput>;
  getSpendSummary(
    args: GetSpendSummaryCommandInput,
    cb: (err: any, data?: GetSpendSummaryCommandOutput) => void
  ): void;
  getSpendSummary(
    args: GetSpendSummaryCommandInput,
    options: StartupsRequestOptions,
    cb: (err: any, data?: GetSpendSummaryCommandOutput) => void
  ): void;
}

/**
 * AWS Startups
 * @public
 */
export class Startups extends StartupsClient implements Startups {}
createAggregatedClient(commands, Startups);
