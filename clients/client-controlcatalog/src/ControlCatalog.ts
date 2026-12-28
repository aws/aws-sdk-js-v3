// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type GetControlCommandInput,
  type GetControlCommandOutput,
  GetControlCommand,
} from "./commands/GetControlCommand";
import {
  type ListCommonControlsCommandInput,
  type ListCommonControlsCommandOutput,
  ListCommonControlsCommand,
} from "./commands/ListCommonControlsCommand";
import {
  type ListControlMappingsCommandInput,
  type ListControlMappingsCommandOutput,
  ListControlMappingsCommand,
} from "./commands/ListControlMappingsCommand";
import {
  type ListControlsCommandInput,
  type ListControlsCommandOutput,
  ListControlsCommand,
} from "./commands/ListControlsCommand";
import {
  type ListDomainsCommandInput,
  type ListDomainsCommandOutput,
  ListDomainsCommand,
} from "./commands/ListDomainsCommand";
import {
  type ListObjectivesCommandInput,
  type ListObjectivesCommandOutput,
  ListObjectivesCommand,
} from "./commands/ListObjectivesCommand";
import { ControlCatalogClient } from "./ControlCatalogClient";
import { paginateListCommonControls } from "./pagination/ListCommonControlsPaginator";
import { paginateListControlMappings } from "./pagination/ListControlMappingsPaginator";
import { paginateListControls } from "./pagination/ListControlsPaginator";
import { paginateListDomains } from "./pagination/ListDomainsPaginator";
import { paginateListObjectives } from "./pagination/ListObjectivesPaginator";

const commands = {
  GetControlCommand,
  ListCommonControlsCommand,
  ListControlMappingsCommand,
  ListControlsCommand,
  ListDomainsCommand,
  ListObjectivesCommand,
};
const paginators = {
  paginateListCommonControls,
  paginateListControlMappings,
  paginateListControls,
  paginateListDomains,
  paginateListObjectives,
};

/**
 * @public
 */
export interface ControlCatalogRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ControlCatalog {
  /**
   * @see {@link GetControlCommand}
   */
  getControl(
    args: GetControlCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<GetControlCommandOutput>;
  getControl(
    args: GetControlCommandInput,
    cb: (err: any, data?: GetControlCommandOutput) => void
  ): void;
  getControl(
    args: GetControlCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: GetControlCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommonControlsCommand}
   */
  listCommonControls(): Promise<ListCommonControlsCommandOutput>;
  listCommonControls(
    args: ListCommonControlsCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<ListCommonControlsCommandOutput>;
  listCommonControls(
    args: ListCommonControlsCommandInput,
    cb: (err: any, data?: ListCommonControlsCommandOutput) => void
  ): void;
  listCommonControls(
    args: ListCommonControlsCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: ListCommonControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlMappingsCommand}
   */
  listControlMappings(): Promise<ListControlMappingsCommandOutput>;
  listControlMappings(
    args: ListControlMappingsCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<ListControlMappingsCommandOutput>;
  listControlMappings(
    args: ListControlMappingsCommandInput,
    cb: (err: any, data?: ListControlMappingsCommandOutput) => void
  ): void;
  listControlMappings(
    args: ListControlMappingsCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: ListControlMappingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListControlsCommand}
   */
  listControls(): Promise<ListControlsCommandOutput>;
  listControls(
    args: ListControlsCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<ListControlsCommandOutput>;
  listControls(
    args: ListControlsCommandInput,
    cb: (err: any, data?: ListControlsCommandOutput) => void
  ): void;
  listControls(
    args: ListControlsCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: ListControlsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   */
  listDomains(): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;
  listDomains(
    args: ListDomainsCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListObjectivesCommand}
   */
  listObjectives(): Promise<ListObjectivesCommandOutput>;
  listObjectives(
    args: ListObjectivesCommandInput,
    options?: ControlCatalogRequestOptions
  ): Promise<ListObjectivesCommandOutput>;
  listObjectives(
    args: ListObjectivesCommandInput,
    cb: (err: any, data?: ListObjectivesCommandOutput) => void
  ): void;
  listObjectives(
    args: ListObjectivesCommandInput,
    options: ControlCatalogRequestOptions,
    cb: (err: any, data?: ListObjectivesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCommonControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCommonControlsCommandOutput}.
   */
  paginateListCommonControls(
    args?: ListCommonControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCommonControlsCommandOutput, NonNullable<ListCommonControlsCommandOutput["CommonControls"]>[number]>;

  /**
   * @see {@link ListControlMappingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlMappingsCommandOutput}.
   */
  paginateListControlMappings(
    args?: ListControlMappingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlMappingsCommandOutput, NonNullable<ListControlMappingsCommandOutput["ControlMappings"]>[number]>;

  /**
   * @see {@link ListControlsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListControlsCommandOutput}.
   */
  paginateListControls(
    args?: ListControlsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListControlsCommandOutput, NonNullable<ListControlsCommandOutput["Controls"]>[number]>;

  /**
   * @see {@link ListDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsCommandOutput}.
   */
  paginateListDomains(
    args?: ListDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["Domains"]>[number]>;

  /**
   * @see {@link ListObjectivesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListObjectivesCommandOutput}.
   */
  paginateListObjectives(
    args?: ListObjectivesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListObjectivesCommandOutput, NonNullable<ListObjectivesCommandOutput["Objectives"]>[number]>;
}

/**
 * Welcome to the Control Catalog API reference. This guide is for developers who need detailed information about how to programmatically
 * identify and filter the common controls and related metadata that are available to Amazon Web Services customers. This API reference
 * provides descriptions, syntax, and usage examples for each of the actions and data types that are supported by Control Catalog.
 *
 * Use the following links to get started with the Control Catalog API:
 *
 * - [Actions](https://docs.aws.amazon.com/controlcatalog/latest/APIReference/API_Operations.html): An alphabetical list of all Control
 *   Catalog API operations.
 * - [Data types](https://docs.aws.amazon.com/controlcatalog/latest/APIReference/API_Types.html): An alphabetical list of all Control
 *   Catalog data types.
 * - [Common parameters](https://docs.aws.amazon.com/controlcatalog/latest/APIReference/CommonParameters.html): Parameters that all
 *   operations can use.
 * - [Common errors](https://docs.aws.amazon.com/controlcatalog/latest/APIReference/CommonErrors.html): Client and server errors that all
 *   operations can return.
 *
 * @public
 */
export class ControlCatalog extends ControlCatalogClient implements ControlCatalog {}
createAggregatedClient(commands, ControlCatalog, { paginators });
