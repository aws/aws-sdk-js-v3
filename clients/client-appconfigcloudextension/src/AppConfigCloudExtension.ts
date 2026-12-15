// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions, MetricsRecorder as __MetricsRecorder } from "@smithy/types";

import { AppConfigCloudExtensionClient } from "./AppConfigCloudExtensionClient";
import {
  type GetConfigurationCommandInput,
  type GetConfigurationCommandOutput,
  GetConfigurationCommand,
} from "./commands/GetConfigurationCommand";
import { type GetFlagCommandInput, type GetFlagCommandOutput, GetFlagCommand } from "./commands/GetFlagCommand";

const commands = {
  GetConfigurationCommand,
  GetFlagCommand,
};

/**
 * @public
 */
export interface AppConfigCloudExtensionRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AppConfigCloudExtension {
  /**
   * @see {@link GetConfigurationCommand}
   */
  getConfiguration(
    args: GetConfigurationCommandInput,
    options?: AppConfigCloudExtensionRequestOptions
  ): Promise<GetConfigurationCommandOutput>;
  getConfiguration(
    args: GetConfigurationCommandInput,
    cb: (err: any, data?: GetConfigurationCommandOutput) => void
  ): void;
  getConfiguration(
    args: GetConfigurationCommandInput,
    options: AppConfigCloudExtensionRequestOptions,
    cb: (err: any, data?: GetConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFlagCommand}
   */
  getFlag(
    args: GetFlagCommandInput,
    options?: AppConfigCloudExtensionRequestOptions
  ): Promise<GetFlagCommandOutput>;
  getFlag(
    args: GetFlagCommandInput,
    cb: (err: any, data?: GetFlagCommandOutput) => void
  ): void;
  getFlag(
    args: GetFlagCommandInput,
    options: AppConfigCloudExtensionRequestOptions,
    cb: (err: any, data?: GetFlagCommandOutput) => void
  ): void;
}

/**
 * Serves AWS AppConfig configurations and feature flags from a local cache through the AWS Cloud Extensions runtime. By default, send
 * requests to http://localhost:5333/appconfig.
 * @public
 */
export class AppConfigCloudExtension extends AppConfigCloudExtensionClient implements AppConfigCloudExtension {}
createAggregatedClient(commands, AppConfigCloudExtension);
