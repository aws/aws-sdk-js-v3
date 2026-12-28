// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateLicenseCommandInput,
  type AssociateLicenseCommandOutput,
  AssociateLicenseCommand,
} from "./commands/AssociateLicenseCommand";
import {
  type CreateWorkspaceApiKeyCommandInput,
  type CreateWorkspaceApiKeyCommandOutput,
  CreateWorkspaceApiKeyCommand,
} from "./commands/CreateWorkspaceApiKeyCommand";
import {
  type CreateWorkspaceCommandInput,
  type CreateWorkspaceCommandOutput,
  CreateWorkspaceCommand,
} from "./commands/CreateWorkspaceCommand";
import {
  type CreateWorkspaceServiceAccountCommandInput,
  type CreateWorkspaceServiceAccountCommandOutput,
  CreateWorkspaceServiceAccountCommand,
} from "./commands/CreateWorkspaceServiceAccountCommand";
import {
  type CreateWorkspaceServiceAccountTokenCommandInput,
  type CreateWorkspaceServiceAccountTokenCommandOutput,
  CreateWorkspaceServiceAccountTokenCommand,
} from "./commands/CreateWorkspaceServiceAccountTokenCommand";
import {
  type DeleteWorkspaceApiKeyCommandInput,
  type DeleteWorkspaceApiKeyCommandOutput,
  DeleteWorkspaceApiKeyCommand,
} from "./commands/DeleteWorkspaceApiKeyCommand";
import {
  type DeleteWorkspaceCommandInput,
  type DeleteWorkspaceCommandOutput,
  DeleteWorkspaceCommand,
} from "./commands/DeleteWorkspaceCommand";
import {
  type DeleteWorkspaceServiceAccountCommandInput,
  type DeleteWorkspaceServiceAccountCommandOutput,
  DeleteWorkspaceServiceAccountCommand,
} from "./commands/DeleteWorkspaceServiceAccountCommand";
import {
  type DeleteWorkspaceServiceAccountTokenCommandInput,
  type DeleteWorkspaceServiceAccountTokenCommandOutput,
  DeleteWorkspaceServiceAccountTokenCommand,
} from "./commands/DeleteWorkspaceServiceAccountTokenCommand";
import {
  type DescribeWorkspaceAuthenticationCommandInput,
  type DescribeWorkspaceAuthenticationCommandOutput,
  DescribeWorkspaceAuthenticationCommand,
} from "./commands/DescribeWorkspaceAuthenticationCommand";
import {
  type DescribeWorkspaceCommandInput,
  type DescribeWorkspaceCommandOutput,
  DescribeWorkspaceCommand,
} from "./commands/DescribeWorkspaceCommand";
import {
  type DescribeWorkspaceConfigurationCommandInput,
  type DescribeWorkspaceConfigurationCommandOutput,
  DescribeWorkspaceConfigurationCommand,
} from "./commands/DescribeWorkspaceConfigurationCommand";
import {
  type DisassociateLicenseCommandInput,
  type DisassociateLicenseCommandOutput,
  DisassociateLicenseCommand,
} from "./commands/DisassociateLicenseCommand";
import {
  type ListPermissionsCommandInput,
  type ListPermissionsCommandOutput,
  ListPermissionsCommand,
} from "./commands/ListPermissionsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListVersionsCommandInput,
  type ListVersionsCommandOutput,
  ListVersionsCommand,
} from "./commands/ListVersionsCommand";
import {
  type ListWorkspacesCommandInput,
  type ListWorkspacesCommandOutput,
  ListWorkspacesCommand,
} from "./commands/ListWorkspacesCommand";
import {
  type ListWorkspaceServiceAccountsCommandInput,
  type ListWorkspaceServiceAccountsCommandOutput,
  ListWorkspaceServiceAccountsCommand,
} from "./commands/ListWorkspaceServiceAccountsCommand";
import {
  type ListWorkspaceServiceAccountTokensCommandInput,
  type ListWorkspaceServiceAccountTokensCommandOutput,
  ListWorkspaceServiceAccountTokensCommand,
} from "./commands/ListWorkspaceServiceAccountTokensCommand";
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
  type UpdatePermissionsCommandInput,
  type UpdatePermissionsCommandOutput,
  UpdatePermissionsCommand,
} from "./commands/UpdatePermissionsCommand";
import {
  type UpdateWorkspaceAuthenticationCommandInput,
  type UpdateWorkspaceAuthenticationCommandOutput,
  UpdateWorkspaceAuthenticationCommand,
} from "./commands/UpdateWorkspaceAuthenticationCommand";
import {
  type UpdateWorkspaceCommandInput,
  type UpdateWorkspaceCommandOutput,
  UpdateWorkspaceCommand,
} from "./commands/UpdateWorkspaceCommand";
import {
  type UpdateWorkspaceConfigurationCommandInput,
  type UpdateWorkspaceConfigurationCommandOutput,
  UpdateWorkspaceConfigurationCommand,
} from "./commands/UpdateWorkspaceConfigurationCommand";
import { GrafanaClient } from "./GrafanaClient";
import { paginateListPermissions } from "./pagination/ListPermissionsPaginator";
import { paginateListVersions } from "./pagination/ListVersionsPaginator";
import { paginateListWorkspaceServiceAccounts } from "./pagination/ListWorkspaceServiceAccountsPaginator";
import { paginateListWorkspaceServiceAccountTokens } from "./pagination/ListWorkspaceServiceAccountTokensPaginator";
import { paginateListWorkspaces } from "./pagination/ListWorkspacesPaginator";

const commands = {
  AssociateLicenseCommand,
  CreateWorkspaceCommand,
  CreateWorkspaceApiKeyCommand,
  CreateWorkspaceServiceAccountCommand,
  CreateWorkspaceServiceAccountTokenCommand,
  DeleteWorkspaceCommand,
  DeleteWorkspaceApiKeyCommand,
  DeleteWorkspaceServiceAccountCommand,
  DeleteWorkspaceServiceAccountTokenCommand,
  DescribeWorkspaceCommand,
  DescribeWorkspaceAuthenticationCommand,
  DescribeWorkspaceConfigurationCommand,
  DisassociateLicenseCommand,
  ListPermissionsCommand,
  ListTagsForResourceCommand,
  ListVersionsCommand,
  ListWorkspacesCommand,
  ListWorkspaceServiceAccountsCommand,
  ListWorkspaceServiceAccountTokensCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdatePermissionsCommand,
  UpdateWorkspaceCommand,
  UpdateWorkspaceAuthenticationCommand,
  UpdateWorkspaceConfigurationCommand,
};
const paginators = {
  paginateListPermissions,
  paginateListVersions,
  paginateListWorkspaces,
  paginateListWorkspaceServiceAccounts,
  paginateListWorkspaceServiceAccountTokens,
};

/**
 * @public
 */
export interface GrafanaRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Grafana {
  /**
   * @see {@link AssociateLicenseCommand}
   */
  associateLicense(
    args: AssociateLicenseCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<AssociateLicenseCommandOutput>;
  associateLicense(
    args: AssociateLicenseCommandInput,
    cb: (err: any, data?: AssociateLicenseCommandOutput) => void
  ): void;
  associateLicense(
    args: AssociateLicenseCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: AssociateLicenseCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceCommand}
   */
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<CreateWorkspaceCommandOutput>;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;
  createWorkspace(
    args: CreateWorkspaceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: CreateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceApiKeyCommand}
   */
  createWorkspaceApiKey(
    args: CreateWorkspaceApiKeyCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<CreateWorkspaceApiKeyCommandOutput>;
  createWorkspaceApiKey(
    args: CreateWorkspaceApiKeyCommandInput,
    cb: (err: any, data?: CreateWorkspaceApiKeyCommandOutput) => void
  ): void;
  createWorkspaceApiKey(
    args: CreateWorkspaceApiKeyCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: CreateWorkspaceApiKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceServiceAccountCommand}
   */
  createWorkspaceServiceAccount(
    args: CreateWorkspaceServiceAccountCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<CreateWorkspaceServiceAccountCommandOutput>;
  createWorkspaceServiceAccount(
    args: CreateWorkspaceServiceAccountCommandInput,
    cb: (err: any, data?: CreateWorkspaceServiceAccountCommandOutput) => void
  ): void;
  createWorkspaceServiceAccount(
    args: CreateWorkspaceServiceAccountCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: CreateWorkspaceServiceAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWorkspaceServiceAccountTokenCommand}
   */
  createWorkspaceServiceAccountToken(
    args: CreateWorkspaceServiceAccountTokenCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<CreateWorkspaceServiceAccountTokenCommandOutput>;
  createWorkspaceServiceAccountToken(
    args: CreateWorkspaceServiceAccountTokenCommandInput,
    cb: (err: any, data?: CreateWorkspaceServiceAccountTokenCommandOutput) => void
  ): void;
  createWorkspaceServiceAccountToken(
    args: CreateWorkspaceServiceAccountTokenCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: CreateWorkspaceServiceAccountTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceCommand}
   */
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DeleteWorkspaceCommandOutput>;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;
  deleteWorkspace(
    args: DeleteWorkspaceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceApiKeyCommand}
   */
  deleteWorkspaceApiKey(
    args: DeleteWorkspaceApiKeyCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DeleteWorkspaceApiKeyCommandOutput>;
  deleteWorkspaceApiKey(
    args: DeleteWorkspaceApiKeyCommandInput,
    cb: (err: any, data?: DeleteWorkspaceApiKeyCommandOutput) => void
  ): void;
  deleteWorkspaceApiKey(
    args: DeleteWorkspaceApiKeyCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceApiKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceServiceAccountCommand}
   */
  deleteWorkspaceServiceAccount(
    args: DeleteWorkspaceServiceAccountCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DeleteWorkspaceServiceAccountCommandOutput>;
  deleteWorkspaceServiceAccount(
    args: DeleteWorkspaceServiceAccountCommandInput,
    cb: (err: any, data?: DeleteWorkspaceServiceAccountCommandOutput) => void
  ): void;
  deleteWorkspaceServiceAccount(
    args: DeleteWorkspaceServiceAccountCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceServiceAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWorkspaceServiceAccountTokenCommand}
   */
  deleteWorkspaceServiceAccountToken(
    args: DeleteWorkspaceServiceAccountTokenCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DeleteWorkspaceServiceAccountTokenCommandOutput>;
  deleteWorkspaceServiceAccountToken(
    args: DeleteWorkspaceServiceAccountTokenCommandInput,
    cb: (err: any, data?: DeleteWorkspaceServiceAccountTokenCommandOutput) => void
  ): void;
  deleteWorkspaceServiceAccountToken(
    args: DeleteWorkspaceServiceAccountTokenCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DeleteWorkspaceServiceAccountTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceCommand}
   */
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DescribeWorkspaceCommandOutput>;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;
  describeWorkspace(
    args: DescribeWorkspaceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceAuthenticationCommand}
   */
  describeWorkspaceAuthentication(
    args: DescribeWorkspaceAuthenticationCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DescribeWorkspaceAuthenticationCommandOutput>;
  describeWorkspaceAuthentication(
    args: DescribeWorkspaceAuthenticationCommandInput,
    cb: (err: any, data?: DescribeWorkspaceAuthenticationCommandOutput) => void
  ): void;
  describeWorkspaceAuthentication(
    args: DescribeWorkspaceAuthenticationCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceAuthenticationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWorkspaceConfigurationCommand}
   */
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DescribeWorkspaceConfigurationCommandOutput>;
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    cb: (err: any, data?: DescribeWorkspaceConfigurationCommandOutput) => void
  ): void;
  describeWorkspaceConfiguration(
    args: DescribeWorkspaceConfigurationCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DescribeWorkspaceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateLicenseCommand}
   */
  disassociateLicense(
    args: DisassociateLicenseCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<DisassociateLicenseCommandOutput>;
  disassociateLicense(
    args: DisassociateLicenseCommandInput,
    cb: (err: any, data?: DisassociateLicenseCommandOutput) => void
  ): void;
  disassociateLicense(
    args: DisassociateLicenseCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: DisassociateLicenseCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionsCommand}
   */
  listPermissions(
    args: ListPermissionsCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListPermissionsCommandOutput>;
  listPermissions(
    args: ListPermissionsCommandInput,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;
  listPermissions(
    args: ListPermissionsCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListVersionsCommand}
   */
  listVersions(): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListVersionsCommandOutput>;
  listVersions(
    args: ListVersionsCommandInput,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;
  listVersions(
    args: ListVersionsCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspacesCommand}
   */
  listWorkspaces(): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListWorkspacesCommandOutput>;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;
  listWorkspaces(
    args: ListWorkspacesCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListWorkspacesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspaceServiceAccountsCommand}
   */
  listWorkspaceServiceAccounts(
    args: ListWorkspaceServiceAccountsCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListWorkspaceServiceAccountsCommandOutput>;
  listWorkspaceServiceAccounts(
    args: ListWorkspaceServiceAccountsCommandInput,
    cb: (err: any, data?: ListWorkspaceServiceAccountsCommandOutput) => void
  ): void;
  listWorkspaceServiceAccounts(
    args: ListWorkspaceServiceAccountsCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListWorkspaceServiceAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWorkspaceServiceAccountTokensCommand}
   */
  listWorkspaceServiceAccountTokens(
    args: ListWorkspaceServiceAccountTokensCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<ListWorkspaceServiceAccountTokensCommandOutput>;
  listWorkspaceServiceAccountTokens(
    args: ListWorkspaceServiceAccountTokensCommandInput,
    cb: (err: any, data?: ListWorkspaceServiceAccountTokensCommandOutput) => void
  ): void;
  listWorkspaceServiceAccountTokens(
    args: ListWorkspaceServiceAccountTokensCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: ListWorkspaceServiceAccountTokensCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdatePermissionsCommand}
   */
  updatePermissions(
    args: UpdatePermissionsCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<UpdatePermissionsCommandOutput>;
  updatePermissions(
    args: UpdatePermissionsCommandInput,
    cb: (err: any, data?: UpdatePermissionsCommandOutput) => void
  ): void;
  updatePermissions(
    args: UpdatePermissionsCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: UpdatePermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceCommand}
   */
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<UpdateWorkspaceCommandOutput>;
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    cb: (err: any, data?: UpdateWorkspaceCommandOutput) => void
  ): void;
  updateWorkspace(
    args: UpdateWorkspaceCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceAuthenticationCommand}
   */
  updateWorkspaceAuthentication(
    args: UpdateWorkspaceAuthenticationCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<UpdateWorkspaceAuthenticationCommandOutput>;
  updateWorkspaceAuthentication(
    args: UpdateWorkspaceAuthenticationCommandInput,
    cb: (err: any, data?: UpdateWorkspaceAuthenticationCommandOutput) => void
  ): void;
  updateWorkspaceAuthentication(
    args: UpdateWorkspaceAuthenticationCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceAuthenticationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWorkspaceConfigurationCommand}
   */
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    options?: GrafanaRequestOptions
  ): Promise<UpdateWorkspaceConfigurationCommandOutput>;
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    cb: (err: any, data?: UpdateWorkspaceConfigurationCommandOutput) => void
  ): void;
  updateWorkspaceConfiguration(
    args: UpdateWorkspaceConfigurationCommandInput,
    options: GrafanaRequestOptions,
    cb: (err: any, data?: UpdateWorkspaceConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPermissionsCommandOutput}.
   */
  paginateListPermissions(
    args: ListPermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPermissionsCommandOutput, NonNullable<ListPermissionsCommandOutput["permissions"]>[number]>;

  /**
   * @see {@link ListVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListVersionsCommandOutput}.
   */
  paginateListVersions(
    args?: ListVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListVersionsCommandOutput, NonNullable<ListVersionsCommandOutput["grafanaVersions"]>[number]>;

  /**
   * @see {@link ListWorkspacesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspacesCommandOutput}.
   */
  paginateListWorkspaces(
    args?: ListWorkspacesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]>;

  /**
   * @see {@link ListWorkspaceServiceAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspaceServiceAccountsCommandOutput}.
   */
  paginateListWorkspaceServiceAccounts(
    args: ListWorkspaceServiceAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspaceServiceAccountsCommandOutput, NonNullable<ListWorkspaceServiceAccountsCommandOutput["serviceAccounts"]>[number]>;

  /**
   * @see {@link ListWorkspaceServiceAccountTokensCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWorkspaceServiceAccountTokensCommandOutput}.
   */
  paginateListWorkspaceServiceAccountTokens(
    args: ListWorkspaceServiceAccountTokensCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWorkspaceServiceAccountTokensCommandOutput, NonNullable<ListWorkspaceServiceAccountTokensCommandOutput["serviceAccountTokens"]>[number]>;
}

/**
 * Amazon Managed Grafana is a fully managed and secure data visualization service that you can use to instantly query, correlate, and
 * visualize operational metrics, logs, and traces from multiple sources. Amazon Managed Grafana makes it easy to deploy, operate, and
 * scale Grafana, a widely deployed data visualization tool that is popular for its extensible data support.
 *
 * With Amazon Managed Grafana, you create logically isolated Grafana servers called *workspaces*. In a workspace, you can create Grafana
 * dashboards and visualizations to analyze your metrics, logs, and traces without having to build, package, or deploy any hardware to run
 * Grafana servers.
 *
 * @public
 */
export class Grafana extends GrafanaClient implements Grafana {}
createAggregatedClient(commands, Grafana, { paginators });
