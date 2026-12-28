// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  Paginator,
} from "@smithy/types";

import {
  type CreateMonitorCommandInput,
  type CreateMonitorCommandOutput,
  CreateMonitorCommand,
} from "./commands/CreateMonitorCommand";
import {
  type DeleteMonitorCommandInput,
  type DeleteMonitorCommandOutput,
  DeleteMonitorCommand,
} from "./commands/DeleteMonitorCommand";
import {
  type GetHealthEventCommandInput,
  type GetHealthEventCommandOutput,
  GetHealthEventCommand,
} from "./commands/GetHealthEventCommand";
import {
  type GetInternetEventCommandInput,
  type GetInternetEventCommandOutput,
  GetInternetEventCommand,
} from "./commands/GetInternetEventCommand";
import {
  type GetMonitorCommandInput,
  type GetMonitorCommandOutput,
  GetMonitorCommand,
} from "./commands/GetMonitorCommand";
import {
  type GetQueryResultsCommandInput,
  type GetQueryResultsCommandOutput,
  GetQueryResultsCommand,
} from "./commands/GetQueryResultsCommand";
import {
  type GetQueryStatusCommandInput,
  type GetQueryStatusCommandOutput,
  GetQueryStatusCommand,
} from "./commands/GetQueryStatusCommand";
import {
  type ListHealthEventsCommandInput,
  type ListHealthEventsCommandOutput,
  ListHealthEventsCommand,
} from "./commands/ListHealthEventsCommand";
import {
  type ListInternetEventsCommandInput,
  type ListInternetEventsCommandOutput,
  ListInternetEventsCommand,
} from "./commands/ListInternetEventsCommand";
import {
  type ListMonitorsCommandInput,
  type ListMonitorsCommandOutput,
  ListMonitorsCommand,
} from "./commands/ListMonitorsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type StartQueryCommandInput,
  type StartQueryCommandOutput,
  StartQueryCommand,
} from "./commands/StartQueryCommand";
import { type StopQueryCommandInput, type StopQueryCommandOutput, StopQueryCommand } from "./commands/StopQueryCommand";
import {
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TagResourceCommand,
} from "./commands/TagResourceCommand";
import {
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UntagResourceCommand,
} from "./commands/UntagResourceCommand";
import {
  type UpdateMonitorCommandInput,
  type UpdateMonitorCommandOutput,
  UpdateMonitorCommand,
} from "./commands/UpdateMonitorCommand";
import { InternetMonitorClient } from "./InternetMonitorClient";
import { paginateGetQueryResults } from "./pagination/GetQueryResultsPaginator";
import { paginateListHealthEvents } from "./pagination/ListHealthEventsPaginator";
import { paginateListInternetEvents } from "./pagination/ListInternetEventsPaginator";
import { paginateListMonitors } from "./pagination/ListMonitorsPaginator";

const commands = {
  CreateMonitorCommand,
  DeleteMonitorCommand,
  GetHealthEventCommand,
  GetInternetEventCommand,
  GetMonitorCommand,
  GetQueryResultsCommand,
  GetQueryStatusCommand,
  ListHealthEventsCommand,
  ListInternetEventsCommand,
  ListMonitorsCommand,
  ListTagsForResourceCommand,
  StartQueryCommand,
  StopQueryCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateMonitorCommand,
};
const paginators = {
  paginateGetQueryResults,
  paginateListHealthEvents,
  paginateListInternetEvents,
  paginateListMonitors,
};

/**
 * @public
 */
export interface InternetMonitorRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface InternetMonitor {
  /**
   * @see {@link CreateMonitorCommand}
   */
  createMonitor(
    args: CreateMonitorCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<CreateMonitorCommandOutput>;
  createMonitor(
    args: CreateMonitorCommandInput,
    cb: (err: any, data?: CreateMonitorCommandOutput) => void
  ): void;
  createMonitor(
    args: CreateMonitorCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: CreateMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMonitorCommand}
   */
  deleteMonitor(
    args: DeleteMonitorCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<DeleteMonitorCommandOutput>;
  deleteMonitor(
    args: DeleteMonitorCommandInput,
    cb: (err: any, data?: DeleteMonitorCommandOutput) => void
  ): void;
  deleteMonitor(
    args: DeleteMonitorCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: DeleteMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetHealthEventCommand}
   */
  getHealthEvent(
    args: GetHealthEventCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<GetHealthEventCommandOutput>;
  getHealthEvent(
    args: GetHealthEventCommandInput,
    cb: (err: any, data?: GetHealthEventCommandOutput) => void
  ): void;
  getHealthEvent(
    args: GetHealthEventCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: GetHealthEventCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInternetEventCommand}
   */
  getInternetEvent(
    args: GetInternetEventCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<GetInternetEventCommandOutput>;
  getInternetEvent(
    args: GetInternetEventCommandInput,
    cb: (err: any, data?: GetInternetEventCommandOutput) => void
  ): void;
  getInternetEvent(
    args: GetInternetEventCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: GetInternetEventCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMonitorCommand}
   */
  getMonitor(
    args: GetMonitorCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<GetMonitorCommandOutput>;
  getMonitor(
    args: GetMonitorCommandInput,
    cb: (err: any, data?: GetMonitorCommandOutput) => void
  ): void;
  getMonitor(
    args: GetMonitorCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: GetMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryResultsCommand}
   */
  getQueryResults(
    args: GetQueryResultsCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<GetQueryResultsCommandOutput>;
  getQueryResults(
    args: GetQueryResultsCommandInput,
    cb: (err: any, data?: GetQueryResultsCommandOutput) => void
  ): void;
  getQueryResults(
    args: GetQueryResultsCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: GetQueryResultsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryStatusCommand}
   */
  getQueryStatus(
    args: GetQueryStatusCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<GetQueryStatusCommandOutput>;
  getQueryStatus(
    args: GetQueryStatusCommandInput,
    cb: (err: any, data?: GetQueryStatusCommandOutput) => void
  ): void;
  getQueryStatus(
    args: GetQueryStatusCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: GetQueryStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link ListHealthEventsCommand}
   */
  listHealthEvents(
    args: ListHealthEventsCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<ListHealthEventsCommandOutput>;
  listHealthEvents(
    args: ListHealthEventsCommandInput,
    cb: (err: any, data?: ListHealthEventsCommandOutput) => void
  ): void;
  listHealthEvents(
    args: ListHealthEventsCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: ListHealthEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInternetEventsCommand}
   */
  listInternetEvents(): Promise<ListInternetEventsCommandOutput>;
  listInternetEvents(
    args: ListInternetEventsCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<ListInternetEventsCommandOutput>;
  listInternetEvents(
    args: ListInternetEventsCommandInput,
    cb: (err: any, data?: ListInternetEventsCommandOutput) => void
  ): void;
  listInternetEvents(
    args: ListInternetEventsCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: ListInternetEventsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMonitorsCommand}
   */
  listMonitors(): Promise<ListMonitorsCommandOutput>;
  listMonitors(
    args: ListMonitorsCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<ListMonitorsCommandOutput>;
  listMonitors(
    args: ListMonitorsCommandInput,
    cb: (err: any, data?: ListMonitorsCommandOutput) => void
  ): void;
  listMonitors(
    args: ListMonitorsCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: ListMonitorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link StartQueryCommand}
   */
  startQuery(
    args: StartQueryCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<StartQueryCommandOutput>;
  startQuery(
    args: StartQueryCommandInput,
    cb: (err: any, data?: StartQueryCommandOutput) => void
  ): void;
  startQuery(
    args: StartQueryCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: StartQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link StopQueryCommand}
   */
  stopQuery(
    args: StopQueryCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<StopQueryCommandOutput>;
  stopQuery(
    args: StopQueryCommandInput,
    cb: (err: any, data?: StopQueryCommandOutput) => void
  ): void;
  stopQuery(
    args: StopQueryCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: StopQueryCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMonitorCommand}
   */
  updateMonitor(
    args: UpdateMonitorCommandInput,
    options?: InternetMonitorRequestOptions
  ): Promise<UpdateMonitorCommandOutput>;
  updateMonitor(
    args: UpdateMonitorCommandInput,
    cb: (err: any, data?: UpdateMonitorCommandOutput) => void
  ): void;
  updateMonitor(
    args: UpdateMonitorCommandInput,
    options: InternetMonitorRequestOptions,
    cb: (err: any, data?: UpdateMonitorCommandOutput) => void
  ): void;

  /**
   * @see {@link GetQueryResultsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetQueryResultsCommandOutput}.
   */
  paginateGetQueryResults(
    args: GetQueryResultsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): Paginator<GetQueryResultsCommandOutput>;

  /**
   * @see {@link ListHealthEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListHealthEventsCommandOutput}.
   */
  paginateListHealthEvents(
    args: ListHealthEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListHealthEventsCommandOutput, NonNullable<ListHealthEventsCommandOutput["HealthEvents"]>[number]>;

  /**
   * @see {@link ListInternetEventsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInternetEventsCommandOutput}.
   */
  paginateListInternetEvents(
    args?: ListInternetEventsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInternetEventsCommandOutput, NonNullable<ListInternetEventsCommandOutput["InternetEvents"]>[number]>;

  /**
   * @see {@link ListMonitorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMonitorsCommandOutput}.
   */
  paginateListMonitors(
    args?: ListMonitorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["Monitors"]>[number]>;
}

/**
 * Amazon CloudWatch Internet Monitor provides visibility into how internet issues impact the performance and availability between your
 * applications hosted on Amazon Web Services and your end users. It can reduce the time it takes for you to diagnose internet issues from
 * days to minutes. Internet Monitor uses the connectivity data that Amazon Web Services captures from its global networking footprint to
 * calculate a baseline of performance and availability for internet traffic. This is the same data that Amazon Web Services uses to
 * monitor internet uptime and availability. With those measurements as a baseline, Internet Monitor raises awareness for you when there
 * are significant problems for your end users in the different geographic locations where your application runs.
 *
 * Internet Monitor publishes internet measurements to CloudWatch Logs and CloudWatch Metrics, to easily support using CloudWatch tools
 * with health information for geographies and networks specific to your application. Internet Monitor sends health events to Amazon
 * EventBridge so that you can set up notifications. If an issue is caused by the Amazon Web Services network, you also automatically
 * receive an Amazon Web Services Health Dashboard notification with the steps that Amazon Web Services is taking to mitigate the problem.
 *
 * To use Internet Monitor, you create a *monitor* and associate your application's resources with it - VPCs, NLBs, CloudFront
 * distributions, or WorkSpaces directories - so Internet Monitor can determine where your application's internet traffic is. Internet
 * Monitor then provides internet measurements from Amazon Web Services that are specific to the locations and ASNs (typically, internet
 * service providers or ISPs) that communicate with your application.
 *
 * For more information, see [Using Amazon CloudWatch Internet
 * Monitor](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.html) in the *Amazon CloudWatch User
 * Guide*.
 *
 * @public
 */
export class InternetMonitor extends InternetMonitorClient implements InternetMonitor {}
createAggregatedClient(commands, InternetMonitor, { paginators });
