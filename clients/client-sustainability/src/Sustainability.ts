// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type GetEstimatedCarbonEmissionsCommandInput,
  type GetEstimatedCarbonEmissionsCommandOutput,
  GetEstimatedCarbonEmissionsCommand,
} from "./commands/GetEstimatedCarbonEmissionsCommand";
import {
  type GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
  type GetEstimatedCarbonEmissionsDimensionValuesCommandOutput,
  GetEstimatedCarbonEmissionsDimensionValuesCommand,
} from "./commands/GetEstimatedCarbonEmissionsDimensionValuesCommand";
import {
  type GetEstimatedWaterAllocationCommandInput,
  type GetEstimatedWaterAllocationCommandOutput,
  GetEstimatedWaterAllocationCommand,
} from "./commands/GetEstimatedWaterAllocationCommand";
import {
  type GetEstimatedWaterAllocationDimensionValuesCommandInput,
  type GetEstimatedWaterAllocationDimensionValuesCommandOutput,
  GetEstimatedWaterAllocationDimensionValuesCommand,
} from "./commands/GetEstimatedWaterAllocationDimensionValuesCommand";
import {
  paginateGetEstimatedCarbonEmissionsDimensionValues,
} from "./pagination/GetEstimatedCarbonEmissionsDimensionValuesPaginator";
import { paginateGetEstimatedCarbonEmissions } from "./pagination/GetEstimatedCarbonEmissionsPaginator";
import {
  paginateGetEstimatedWaterAllocationDimensionValues,
} from "./pagination/GetEstimatedWaterAllocationDimensionValuesPaginator";
import { paginateGetEstimatedWaterAllocation } from "./pagination/GetEstimatedWaterAllocationPaginator";
import { SustainabilityClient } from "./SustainabilityClient";

const commands = {
  GetEstimatedCarbonEmissionsCommand,
  GetEstimatedCarbonEmissionsDimensionValuesCommand,
  GetEstimatedWaterAllocationCommand,
  GetEstimatedWaterAllocationDimensionValuesCommand,
};
const paginators = {
  paginateGetEstimatedCarbonEmissions,
  paginateGetEstimatedCarbonEmissionsDimensionValues,
  paginateGetEstimatedWaterAllocation,
  paginateGetEstimatedWaterAllocationDimensionValues,
};

/**
 * @public
 */
export interface SustainabilityRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Sustainability {
  /**
   * @see {@link GetEstimatedCarbonEmissionsCommand}
   */
  getEstimatedCarbonEmissions(
    args: GetEstimatedCarbonEmissionsCommandInput,
    options?: SustainabilityRequestOptions
  ): Promise<GetEstimatedCarbonEmissionsCommandOutput>;
  getEstimatedCarbonEmissions(
    args: GetEstimatedCarbonEmissionsCommandInput,
    cb: (err: any, data?: GetEstimatedCarbonEmissionsCommandOutput) => void
  ): void;
  getEstimatedCarbonEmissions(
    args: GetEstimatedCarbonEmissionsCommandInput,
    options: SustainabilityRequestOptions,
    cb: (err: any, data?: GetEstimatedCarbonEmissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEstimatedCarbonEmissionsDimensionValuesCommand}
   */
  getEstimatedCarbonEmissionsDimensionValues(
    args: GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
    options?: SustainabilityRequestOptions
  ): Promise<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput>;
  getEstimatedCarbonEmissionsDimensionValues(
    args: GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
    cb: (err: any, data?: GetEstimatedCarbonEmissionsDimensionValuesCommandOutput) => void
  ): void;
  getEstimatedCarbonEmissionsDimensionValues(
    args: GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
    options: SustainabilityRequestOptions,
    cb: (err: any, data?: GetEstimatedCarbonEmissionsDimensionValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEstimatedWaterAllocationCommand}
   */
  getEstimatedWaterAllocation(
    args: GetEstimatedWaterAllocationCommandInput,
    options?: SustainabilityRequestOptions
  ): Promise<GetEstimatedWaterAllocationCommandOutput>;
  getEstimatedWaterAllocation(
    args: GetEstimatedWaterAllocationCommandInput,
    cb: (err: any, data?: GetEstimatedWaterAllocationCommandOutput) => void
  ): void;
  getEstimatedWaterAllocation(
    args: GetEstimatedWaterAllocationCommandInput,
    options: SustainabilityRequestOptions,
    cb: (err: any, data?: GetEstimatedWaterAllocationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEstimatedWaterAllocationDimensionValuesCommand}
   */
  getEstimatedWaterAllocationDimensionValues(
    args: GetEstimatedWaterAllocationDimensionValuesCommandInput,
    options?: SustainabilityRequestOptions
  ): Promise<GetEstimatedWaterAllocationDimensionValuesCommandOutput>;
  getEstimatedWaterAllocationDimensionValues(
    args: GetEstimatedWaterAllocationDimensionValuesCommandInput,
    cb: (err: any, data?: GetEstimatedWaterAllocationDimensionValuesCommandOutput) => void
  ): void;
  getEstimatedWaterAllocationDimensionValues(
    args: GetEstimatedWaterAllocationDimensionValuesCommandInput,
    options: SustainabilityRequestOptions,
    cb: (err: any, data?: GetEstimatedWaterAllocationDimensionValuesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetEstimatedCarbonEmissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEstimatedCarbonEmissionsCommandOutput}.
   */
  paginateGetEstimatedCarbonEmissions(
    args: GetEstimatedCarbonEmissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEstimatedCarbonEmissionsCommandOutput, NonNullable<GetEstimatedCarbonEmissionsCommandOutput["Results"]>[number]>;

  /**
   * @see {@link GetEstimatedCarbonEmissionsDimensionValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEstimatedCarbonEmissionsDimensionValuesCommandOutput}.
   */
  paginateGetEstimatedCarbonEmissionsDimensionValues(
    args: GetEstimatedCarbonEmissionsDimensionValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput, NonNullable<GetEstimatedCarbonEmissionsDimensionValuesCommandOutput["Results"]>[number]>;

  /**
   * @see {@link GetEstimatedWaterAllocationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEstimatedWaterAllocationCommandOutput}.
   */
  paginateGetEstimatedWaterAllocation(
    args: GetEstimatedWaterAllocationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEstimatedWaterAllocationCommandOutput, NonNullable<GetEstimatedWaterAllocationCommandOutput["Results"]>[number]>;

  /**
   * @see {@link GetEstimatedWaterAllocationDimensionValuesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetEstimatedWaterAllocationDimensionValuesCommandOutput}.
   */
  paginateGetEstimatedWaterAllocationDimensionValues(
    args: GetEstimatedWaterAllocationDimensionValuesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetEstimatedWaterAllocationDimensionValuesCommandOutput, NonNullable<GetEstimatedWaterAllocationDimensionValuesCommandOutput["Results"]>[number]>;
}

/**
 * The AWS Sustainability service provides programmatic access to estimated environmental impact data for your Amazon Web Services usage.
 * Use the AWS Sustainability service to retrieve, analyze, and track the environmental impact of your cloud infrastructure over time.
 *
 * With the AWS Sustainability service, you can:
 *
 * - Retrieve estimated carbon emissions and water allocation for your Amazon Web Services usage across different time periods
 * - Group environmental impact data by dimensions such as account, region, and service
 * - Filter environmental impact data to focus on specific accounts, regions, or services
 * - Access multiple carbon emissions calculation methodologies including Location-based Method (LBM) and Market-based Method (MBM)
 * - Aggregate environmental impact data at various time granularities including monthly, quarterly, and yearly periods
 *
 * The API supports pagination for efficient data retrieval and provides dimension values to help you understand the available grouping
 * and filtering options for your account.
 *
 * @public
 */
export class Sustainability extends SustainabilityClient implements Sustainability {}
createAggregatedClient(commands, Sustainability, { paginators });
