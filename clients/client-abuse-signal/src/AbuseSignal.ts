// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { AbuseSignalClient } from "./AbuseSignalClient";
import {
  type CreateAbuseReportCommandInput,
  type CreateAbuseReportCommandOutput,
  CreateAbuseReportCommand,
} from "./commands/CreateAbuseReportCommand";
import {
  type GetAbuseReportStatusCommandInput,
  type GetAbuseReportStatusCommandOutput,
  GetAbuseReportStatusCommand,
} from "./commands/GetAbuseReportStatusCommand";
import {
  type ListAbuseReportStatusesCommandInput,
  type ListAbuseReportStatusesCommandOutput,
  ListAbuseReportStatusesCommand,
} from "./commands/ListAbuseReportStatusesCommand";
import type { AbuseSignalServiceException } from "./models/AbuseSignalServiceException";
import { paginateListAbuseReportStatuses } from "./pagination/ListAbuseReportStatusesPaginator";
import { waitUntilReportProcessing } from "./waiters/waitForReportProcessing";

const commands = {
  CreateAbuseReportCommand,
  GetAbuseReportStatusCommand,
  ListAbuseReportStatusesCommand,
};
const paginators = {
  paginateListAbuseReportStatuses,
};
const waiters = {
  waitUntilReportProcessing,
};

/**
 * @public
 */
export interface AbuseSignalRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AbuseSignal {
  /**
   * @see {@link CreateAbuseReportCommand}
   */
  createAbuseReport(
    args: CreateAbuseReportCommandInput,
    options?: AbuseSignalRequestOptions
  ): Promise<CreateAbuseReportCommandOutput>;
  createAbuseReport(
    args: CreateAbuseReportCommandInput,
    cb: (err: any, data?: CreateAbuseReportCommandOutput) => void
  ): void;
  createAbuseReport(
    args: CreateAbuseReportCommandInput,
    options: AbuseSignalRequestOptions,
    cb: (err: any, data?: CreateAbuseReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAbuseReportStatusCommand}
   */
  getAbuseReportStatus(
    args: GetAbuseReportStatusCommandInput,
    options?: AbuseSignalRequestOptions
  ): Promise<GetAbuseReportStatusCommandOutput>;
  getAbuseReportStatus(
    args: GetAbuseReportStatusCommandInput,
    cb: (err: any, data?: GetAbuseReportStatusCommandOutput) => void
  ): void;
  getAbuseReportStatus(
    args: GetAbuseReportStatusCommandInput,
    options: AbuseSignalRequestOptions,
    cb: (err: any, data?: GetAbuseReportStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAbuseReportStatusesCommand}
   */
  listAbuseReportStatuses(): Promise<ListAbuseReportStatusesCommandOutput>;
  listAbuseReportStatuses(
    args: ListAbuseReportStatusesCommandInput,
    options?: AbuseSignalRequestOptions
  ): Promise<ListAbuseReportStatusesCommandOutput>;
  listAbuseReportStatuses(
    args: ListAbuseReportStatusesCommandInput,
    cb: (err: any, data?: ListAbuseReportStatusesCommandOutput) => void
  ): void;
  listAbuseReportStatuses(
    args: ListAbuseReportStatusesCommandInput,
    options: AbuseSignalRequestOptions,
    cb: (err: any, data?: ListAbuseReportStatusesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAbuseReportStatusesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAbuseReportStatusesCommandOutput}.
   */
  paginateListAbuseReportStatuses(
    args?: ListAbuseReportStatusesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAbuseReportStatusesCommandOutput, NonNullable<ListAbuseReportStatusesCommandOutput["reports"]>[number]>;

  /**
   * @see {@link GetAbuseReportStatusCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilReportProcessing(
    args: GetAbuseReportStatusCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<AbuseSignal>, "client">
  ): Promise<WaiterResult<GetAbuseReportStatusCommandOutput>>;
}

/**
 * Amazon Web Services Abuse Signal
 *
 * Amazon Web Services Abuse Signal API provides programmatic means to report suspected abuse of Amazon Web Services resources. You can
 * use the API to submit abuse reports about Amazon Web Services resources and to track the status of your reports. Amazon Web Services
 * Trust &amp; Safety uses the information that you provide to investigate and try to resolve the incident that you reported.
 *
 * You submit reports in the eXtended Abuse Reporting Format (XARF), an open standard for structured abuse reporting. For more
 * information, see [XARF on the XARF website](https://xarf.org/docs/introduction/). Reports can cover a wide range of abuse categories,
 * including spam, phishing, distributed denial of service (DDoS), malware distribution, and copyright infringement.
 *
 * With the Amazon Web Services Abuse Signal API, you can:
 *
 * - **Submit abuse reports** – Create structured abuse reports by using the XARF format, with full support for all XARF v4 report types.
 * - **Track report status** – Monitor the processing status of submitted reports, from submission through resolution.
 * - **List and filter reports** – Retrieve the status of all reports, with optional filtering by correlation ID.
 * - **Retry submissions safely** – Safely retry report submissions without creating duplicates by using client tokens.
 *
 * > **Important:** **Cross-Region data residency:** By submitting a report, you instruct Amazon Web Services to store it in all supported
 * > Regions (`us-east-1`, `us-west-2`, and `eu-west-2`), including across the United States and Europe. If data must remain in a single
 * > Region, do not include it in the report.
 *
 * @public
 */
export class AbuseSignal extends AbuseSignalClient implements AbuseSignal {}
createAggregatedClient(commands, AbuseSignal, { paginators, waiters });
