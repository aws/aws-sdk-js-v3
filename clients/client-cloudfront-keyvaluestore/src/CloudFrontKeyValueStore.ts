// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { CloudFrontKeyValueStoreClient } from "./CloudFrontKeyValueStoreClient";
import { type DeleteKeyCommandInput, type DeleteKeyCommandOutput, DeleteKeyCommand } from "./commands/DeleteKeyCommand";
import {
  type DescribeKeyValueStoreCommandInput,
  type DescribeKeyValueStoreCommandOutput,
  DescribeKeyValueStoreCommand,
} from "./commands/DescribeKeyValueStoreCommand";
import { type GetKeyCommandInput, type GetKeyCommandOutput, GetKeyCommand } from "./commands/GetKeyCommand";
import { type ListKeysCommandInput, type ListKeysCommandOutput, ListKeysCommand } from "./commands/ListKeysCommand";
import { type PutKeyCommandInput, type PutKeyCommandOutput, PutKeyCommand } from "./commands/PutKeyCommand";
import {
  type UpdateKeysCommandInput,
  type UpdateKeysCommandOutput,
  UpdateKeysCommand,
} from "./commands/UpdateKeysCommand";
import { paginateListKeys } from "./pagination/ListKeysPaginator";

const commands = {
  DeleteKeyCommand,
  DescribeKeyValueStoreCommand,
  GetKeyCommand,
  ListKeysCommand,
  PutKeyCommand,
  UpdateKeysCommand,
};
const paginators = {
  paginateListKeys,
};

/**
 * @public
 */
export interface CloudFrontKeyValueStoreRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CloudFrontKeyValueStore {
  /**
   * @see {@link DeleteKeyCommand}
   */
  deleteKey(
    args: DeleteKeyCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<DeleteKeyCommandOutput>;
  deleteKey(
    args: DeleteKeyCommandInput,
    cb: (err: any, data?: DeleteKeyCommandOutput) => void
  ): void;
  deleteKey(
    args: DeleteKeyCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: DeleteKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeKeyValueStoreCommand}
   */
  describeKeyValueStore(
    args: DescribeKeyValueStoreCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<DescribeKeyValueStoreCommandOutput>;
  describeKeyValueStore(
    args: DescribeKeyValueStoreCommandInput,
    cb: (err: any, data?: DescribeKeyValueStoreCommandOutput) => void
  ): void;
  describeKeyValueStore(
    args: DescribeKeyValueStoreCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: DescribeKeyValueStoreCommandOutput) => void
  ): void;

  /**
   * @see {@link GetKeyCommand}
   */
  getKey(
    args: GetKeyCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<GetKeyCommandOutput>;
  getKey(
    args: GetKeyCommandInput,
    cb: (err: any, data?: GetKeyCommandOutput) => void
  ): void;
  getKey(
    args: GetKeyCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: GetKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link ListKeysCommand}
   */
  listKeys(
    args: ListKeysCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<ListKeysCommandOutput>;
  listKeys(
    args: ListKeysCommandInput,
    cb: (err: any, data?: ListKeysCommandOutput) => void
  ): void;
  listKeys(
    args: ListKeysCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: ListKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link PutKeyCommand}
   */
  putKey(
    args: PutKeyCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<PutKeyCommandOutput>;
  putKey(
    args: PutKeyCommandInput,
    cb: (err: any, data?: PutKeyCommandOutput) => void
  ): void;
  putKey(
    args: PutKeyCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: PutKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateKeysCommand}
   */
  updateKeys(
    args: UpdateKeysCommandInput,
    options?: CloudFrontKeyValueStoreRequestOptions
  ): Promise<UpdateKeysCommandOutput>;
  updateKeys(
    args: UpdateKeysCommandInput,
    cb: (err: any, data?: UpdateKeysCommandOutput) => void
  ): void;
  updateKeys(
    args: UpdateKeysCommandInput,
    options: CloudFrontKeyValueStoreRequestOptions,
    cb: (err: any, data?: UpdateKeysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListKeysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListKeysCommandOutput}.
   */
  paginateListKeys(
    args: ListKeysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Items"]>[number]>;
}

/**
 * You can use Amazon CloudFront KeyValueStore to view and update data in a key value store resource. For more information, see [Using
 * CloudFront KeyValueStore](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/kvs-with-functions.html) in the *Amazon
 * CloudFront Developer Guide*.
 *
 * @public
 */
export class CloudFrontKeyValueStore extends CloudFrontKeyValueStoreClient implements CloudFrontKeyValueStore {}
createAggregatedClient(commands, CloudFrontKeyValueStore, { paginators });
