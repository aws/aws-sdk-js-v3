// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type BatchExecuteStatementCommandInput,
  type BatchExecuteStatementCommandOutput,
  BatchExecuteStatementCommand,
} from "./commands/BatchExecuteStatementCommand";
import {
  type CancelStatementCommandInput,
  type CancelStatementCommandOutput,
  CancelStatementCommand,
} from "./commands/CancelStatementCommand";
import {
  type DescribeStatementCommandInput,
  type DescribeStatementCommandOutput,
  DescribeStatementCommand,
} from "./commands/DescribeStatementCommand";
import {
  type DescribeTableCommandInput,
  type DescribeTableCommandOutput,
  DescribeTableCommand,
} from "./commands/DescribeTableCommand";
import {
  type ExecuteStatementCommandInput,
  type ExecuteStatementCommandOutput,
  ExecuteStatementCommand,
} from "./commands/ExecuteStatementCommand";
import {
  type GetStatementResultCommandInput,
  type GetStatementResultCommandOutput,
  GetStatementResultCommand,
} from "./commands/GetStatementResultCommand";
import {
  type GetStatementResultV2CommandInput,
  type GetStatementResultV2CommandOutput,
  GetStatementResultV2Command,
} from "./commands/GetStatementResultV2Command";
import {
  type ListDatabasesCommandInput,
  type ListDatabasesCommandOutput,
  ListDatabasesCommand,
} from "./commands/ListDatabasesCommand";
import {
  type ListSchemasCommandInput,
  type ListSchemasCommandOutput,
  ListSchemasCommand,
} from "./commands/ListSchemasCommand";
import {
  type ListSessionsCommandInput,
  type ListSessionsCommandOutput,
  ListSessionsCommand,
} from "./commands/ListSessionsCommand";
import {
  type ListStatementsCommandInput,
  type ListStatementsCommandOutput,
  ListStatementsCommand,
} from "./commands/ListStatementsCommand";
import {
  type ListTablesCommandInput,
  type ListTablesCommandOutput,
  ListTablesCommand,
} from "./commands/ListTablesCommand";
import { paginateDescribeTable } from "./pagination/DescribeTablePaginator";
import { paginateGetStatementResult } from "./pagination/GetStatementResultPaginator";
import { paginateGetStatementResultV2 } from "./pagination/GetStatementResultV2Paginator";
import { paginateListDatabases } from "./pagination/ListDatabasesPaginator";
import { paginateListSchemas } from "./pagination/ListSchemasPaginator";
import { paginateListSessions } from "./pagination/ListSessionsPaginator";
import { paginateListStatements } from "./pagination/ListStatementsPaginator";
import { paginateListTables } from "./pagination/ListTablesPaginator";
import { RedshiftDataClient } from "./RedshiftDataClient";

const commands = {
  BatchExecuteStatementCommand,
  CancelStatementCommand,
  DescribeStatementCommand,
  DescribeTableCommand,
  ExecuteStatementCommand,
  GetStatementResultCommand,
  GetStatementResultV2Command,
  ListDatabasesCommand,
  ListSchemasCommand,
  ListSessionsCommand,
  ListStatementsCommand,
  ListTablesCommand,
};
const paginators = {
  paginateDescribeTable,
  paginateGetStatementResult,
  paginateGetStatementResultV2,
  paginateListDatabases,
  paginateListSchemas,
  paginateListSessions,
  paginateListStatements,
  paginateListTables,
};

/**
 * @public
 */
export interface RedshiftDataRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface RedshiftData {
  /**
   * @see {@link BatchExecuteStatementCommand}
   */
  batchExecuteStatement(
    args: BatchExecuteStatementCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<BatchExecuteStatementCommandOutput>;
  batchExecuteStatement(
    args: BatchExecuteStatementCommandInput,
    cb: (err: any, data?: BatchExecuteStatementCommandOutput) => void
  ): void;
  batchExecuteStatement(
    args: BatchExecuteStatementCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: BatchExecuteStatementCommandOutput) => void
  ): void;

  /**
   * @see {@link CancelStatementCommand}
   */
  cancelStatement(
    args: CancelStatementCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<CancelStatementCommandOutput>;
  cancelStatement(
    args: CancelStatementCommandInput,
    cb: (err: any, data?: CancelStatementCommandOutput) => void
  ): void;
  cancelStatement(
    args: CancelStatementCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: CancelStatementCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeStatementCommand}
   */
  describeStatement(
    args: DescribeStatementCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<DescribeStatementCommandOutput>;
  describeStatement(
    args: DescribeStatementCommandInput,
    cb: (err: any, data?: DescribeStatementCommandOutput) => void
  ): void;
  describeStatement(
    args: DescribeStatementCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: DescribeStatementCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTableCommand}
   */
  describeTable(
    args: DescribeTableCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<DescribeTableCommandOutput>;
  describeTable(
    args: DescribeTableCommandInput,
    cb: (err: any, data?: DescribeTableCommandOutput) => void
  ): void;
  describeTable(
    args: DescribeTableCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: DescribeTableCommandOutput) => void
  ): void;

  /**
   * @see {@link ExecuteStatementCommand}
   */
  executeStatement(
    args: ExecuteStatementCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ExecuteStatementCommandOutput>;
  executeStatement(
    args: ExecuteStatementCommandInput,
    cb: (err: any, data?: ExecuteStatementCommandOutput) => void
  ): void;
  executeStatement(
    args: ExecuteStatementCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ExecuteStatementCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStatementResultCommand}
   */
  getStatementResult(
    args: GetStatementResultCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<GetStatementResultCommandOutput>;
  getStatementResult(
    args: GetStatementResultCommandInput,
    cb: (err: any, data?: GetStatementResultCommandOutput) => void
  ): void;
  getStatementResult(
    args: GetStatementResultCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: GetStatementResultCommandOutput) => void
  ): void;

  /**
   * @see {@link GetStatementResultV2Command}
   */
  getStatementResultV2(
    args: GetStatementResultV2CommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<GetStatementResultV2CommandOutput>;
  getStatementResultV2(
    args: GetStatementResultV2CommandInput,
    cb: (err: any, data?: GetStatementResultV2CommandOutput) => void
  ): void;
  getStatementResultV2(
    args: GetStatementResultV2CommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: GetStatementResultV2CommandOutput) => void
  ): void;

  /**
   * @see {@link ListDatabasesCommand}
   */
  listDatabases(): Promise<ListDatabasesCommandOutput>;
  listDatabases(
    args: ListDatabasesCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ListDatabasesCommandOutput>;
  listDatabases(
    args: ListDatabasesCommandInput,
    cb: (err: any, data?: ListDatabasesCommandOutput) => void
  ): void;
  listDatabases(
    args: ListDatabasesCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ListDatabasesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSchemasCommand}
   */
  listSchemas(
    args: ListSchemasCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ListSchemasCommandOutput>;
  listSchemas(
    args: ListSchemasCommandInput,
    cb: (err: any, data?: ListSchemasCommandOutput) => void
  ): void;
  listSchemas(
    args: ListSchemasCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ListSchemasCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSessionsCommand}
   */
  listSessions(): Promise<ListSessionsCommandOutput>;
  listSessions(
    args: ListSessionsCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ListSessionsCommandOutput>;
  listSessions(
    args: ListSessionsCommandInput,
    cb: (err: any, data?: ListSessionsCommandOutput) => void
  ): void;
  listSessions(
    args: ListSessionsCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ListSessionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListStatementsCommand}
   */
  listStatements(): Promise<ListStatementsCommandOutput>;
  listStatements(
    args: ListStatementsCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ListStatementsCommandOutput>;
  listStatements(
    args: ListStatementsCommandInput,
    cb: (err: any, data?: ListStatementsCommandOutput) => void
  ): void;
  listStatements(
    args: ListStatementsCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ListStatementsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTablesCommand}
   */
  listTables(
    args: ListTablesCommandInput,
    options?: RedshiftDataRequestOptions
  ): Promise<ListTablesCommandOutput>;
  listTables(
    args: ListTablesCommandInput,
    cb: (err: any, data?: ListTablesCommandOutput) => void
  ): void;
  listTables(
    args: ListTablesCommandInput,
    options: RedshiftDataRequestOptions,
    cb: (err: any, data?: ListTablesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeTableCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link DescribeTableCommandOutput}.
   */
  paginateDescribeTable(
    args: DescribeTableCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<DescribeTableCommandOutput, NonNullable<DescribeTableCommandOutput["ColumnList"]>[number]>;

  /**
   * @see {@link GetStatementResultCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetStatementResultCommandOutput}.
   */
  paginateGetStatementResult(
    args: GetStatementResultCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetStatementResultCommandOutput, NonNullable<GetStatementResultCommandOutput["Records"]>[number]>;

  /**
   * @see {@link GetStatementResultV2Command}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetStatementResultV2CommandOutput}.
   */
  paginateGetStatementResultV2(
    args: GetStatementResultV2CommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetStatementResultV2CommandOutput, NonNullable<GetStatementResultV2CommandOutput["Records"]>[number]>;

  /**
   * @see {@link ListDatabasesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDatabasesCommandOutput}.
   */
  paginateListDatabases(
    args?: ListDatabasesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDatabasesCommandOutput, NonNullable<ListDatabasesCommandOutput["Databases"]>[number]>;

  /**
   * @see {@link ListSchemasCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSchemasCommandOutput}.
   */
  paginateListSchemas(
    args: ListSchemasCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSchemasCommandOutput, NonNullable<ListSchemasCommandOutput["Schemas"]>[number]>;

  /**
   * @see {@link ListSessionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSessionsCommandOutput}.
   */
  paginateListSessions(
    args?: ListSessionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["Sessions"]>[number]>;

  /**
   * @see {@link ListStatementsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListStatementsCommandOutput}.
   */
  paginateListStatements(
    args?: ListStatementsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListStatementsCommandOutput, NonNullable<ListStatementsCommandOutput["Statements"]>[number]>;

  /**
   * @see {@link ListTablesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTablesCommandOutput}.
   */
  paginateListTables(
    args: ListTablesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTablesCommandOutput, NonNullable<ListTablesCommandOutput["Tables"]>[number]>;
}

/**
 * You can use the Amazon Redshift Data API to run queries on Amazon Redshift tables. You can run SQL statements, which are committed if
 * the statement succeeds.
 *
 * For more information about the Amazon Redshift Data API and CLI usage examples, see [Using the Amazon Redshift Data
 * API](https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html) in the *Amazon Redshift Management Guide*.
 *
 * @public
 */
export class RedshiftData extends RedshiftDataClient implements RedshiftData {}
createAggregatedClient(commands, RedshiftData, { paginators });
