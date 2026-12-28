// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { AmplifyUIBuilderClient } from "./AmplifyUIBuilderClient";
import {
  type CreateComponentCommandInput,
  type CreateComponentCommandOutput,
  CreateComponentCommand,
} from "./commands/CreateComponentCommand";
import {
  type CreateFormCommandInput,
  type CreateFormCommandOutput,
  CreateFormCommand,
} from "./commands/CreateFormCommand";
import {
  type CreateThemeCommandInput,
  type CreateThemeCommandOutput,
  CreateThemeCommand,
} from "./commands/CreateThemeCommand";
import {
  type DeleteComponentCommandInput,
  type DeleteComponentCommandOutput,
  DeleteComponentCommand,
} from "./commands/DeleteComponentCommand";
import {
  type DeleteFormCommandInput,
  type DeleteFormCommandOutput,
  DeleteFormCommand,
} from "./commands/DeleteFormCommand";
import {
  type DeleteThemeCommandInput,
  type DeleteThemeCommandOutput,
  DeleteThemeCommand,
} from "./commands/DeleteThemeCommand";
import {
  type ExchangeCodeForTokenCommandInput,
  type ExchangeCodeForTokenCommandOutput,
  ExchangeCodeForTokenCommand,
} from "./commands/ExchangeCodeForTokenCommand";
import {
  type ExportComponentsCommandInput,
  type ExportComponentsCommandOutput,
  ExportComponentsCommand,
} from "./commands/ExportComponentsCommand";
import {
  type ExportFormsCommandInput,
  type ExportFormsCommandOutput,
  ExportFormsCommand,
} from "./commands/ExportFormsCommand";
import {
  type ExportThemesCommandInput,
  type ExportThemesCommandOutput,
  ExportThemesCommand,
} from "./commands/ExportThemesCommand";
import {
  type GetCodegenJobCommandInput,
  type GetCodegenJobCommandOutput,
  GetCodegenJobCommand,
} from "./commands/GetCodegenJobCommand";
import {
  type GetComponentCommandInput,
  type GetComponentCommandOutput,
  GetComponentCommand,
} from "./commands/GetComponentCommand";
import { type GetFormCommandInput, type GetFormCommandOutput, GetFormCommand } from "./commands/GetFormCommand";
import {
  type GetMetadataCommandInput,
  type GetMetadataCommandOutput,
  GetMetadataCommand,
} from "./commands/GetMetadataCommand";
import { type GetThemeCommandInput, type GetThemeCommandOutput, GetThemeCommand } from "./commands/GetThemeCommand";
import {
  type ListCodegenJobsCommandInput,
  type ListCodegenJobsCommandOutput,
  ListCodegenJobsCommand,
} from "./commands/ListCodegenJobsCommand";
import {
  type ListComponentsCommandInput,
  type ListComponentsCommandOutput,
  ListComponentsCommand,
} from "./commands/ListComponentsCommand";
import { type ListFormsCommandInput, type ListFormsCommandOutput, ListFormsCommand } from "./commands/ListFormsCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListThemesCommandInput,
  type ListThemesCommandOutput,
  ListThemesCommand,
} from "./commands/ListThemesCommand";
import {
  type PutMetadataFlagCommandInput,
  type PutMetadataFlagCommandOutput,
  PutMetadataFlagCommand,
} from "./commands/PutMetadataFlagCommand";
import {
  type RefreshTokenCommandInput,
  type RefreshTokenCommandOutput,
  RefreshTokenCommand,
} from "./commands/RefreshTokenCommand";
import {
  type StartCodegenJobCommandInput,
  type StartCodegenJobCommandOutput,
  StartCodegenJobCommand,
} from "./commands/StartCodegenJobCommand";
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
  type UpdateComponentCommandInput,
  type UpdateComponentCommandOutput,
  UpdateComponentCommand,
} from "./commands/UpdateComponentCommand";
import {
  type UpdateFormCommandInput,
  type UpdateFormCommandOutput,
  UpdateFormCommand,
} from "./commands/UpdateFormCommand";
import {
  type UpdateThemeCommandInput,
  type UpdateThemeCommandOutput,
  UpdateThemeCommand,
} from "./commands/UpdateThemeCommand";
import { paginateExportComponents } from "./pagination/ExportComponentsPaginator";
import { paginateExportForms } from "./pagination/ExportFormsPaginator";
import { paginateExportThemes } from "./pagination/ExportThemesPaginator";
import { paginateListCodegenJobs } from "./pagination/ListCodegenJobsPaginator";
import { paginateListComponents } from "./pagination/ListComponentsPaginator";
import { paginateListForms } from "./pagination/ListFormsPaginator";
import { paginateListThemes } from "./pagination/ListThemesPaginator";

const commands = {
  CreateComponentCommand,
  CreateFormCommand,
  CreateThemeCommand,
  DeleteComponentCommand,
  DeleteFormCommand,
  DeleteThemeCommand,
  ExchangeCodeForTokenCommand,
  ExportComponentsCommand,
  ExportFormsCommand,
  ExportThemesCommand,
  GetCodegenJobCommand,
  GetComponentCommand,
  GetFormCommand,
  GetMetadataCommand,
  GetThemeCommand,
  ListCodegenJobsCommand,
  ListComponentsCommand,
  ListFormsCommand,
  ListTagsForResourceCommand,
  ListThemesCommand,
  PutMetadataFlagCommand,
  RefreshTokenCommand,
  StartCodegenJobCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateComponentCommand,
  UpdateFormCommand,
  UpdateThemeCommand,
};
const paginators = {
  paginateExportComponents,
  paginateExportForms,
  paginateExportThemes,
  paginateListCodegenJobs,
  paginateListComponents,
  paginateListForms,
  paginateListThemes,
};

/**
 * @public
 */
export interface AmplifyUIBuilderRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface AmplifyUIBuilder {
  /**
   * @see {@link CreateComponentCommand}
   */
  createComponent(
    args: CreateComponentCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<CreateComponentCommandOutput>;
  createComponent(
    args: CreateComponentCommandInput,
    cb: (err: any, data?: CreateComponentCommandOutput) => void
  ): void;
  createComponent(
    args: CreateComponentCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: CreateComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateFormCommand}
   */
  createForm(
    args: CreateFormCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<CreateFormCommandOutput>;
  createForm(
    args: CreateFormCommandInput,
    cb: (err: any, data?: CreateFormCommandOutput) => void
  ): void;
  createForm(
    args: CreateFormCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: CreateFormCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateThemeCommand}
   */
  createTheme(
    args: CreateThemeCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<CreateThemeCommandOutput>;
  createTheme(
    args: CreateThemeCommandInput,
    cb: (err: any, data?: CreateThemeCommandOutput) => void
  ): void;
  createTheme(
    args: CreateThemeCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: CreateThemeCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteComponentCommand}
   */
  deleteComponent(
    args: DeleteComponentCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<DeleteComponentCommandOutput>;
  deleteComponent(
    args: DeleteComponentCommandInput,
    cb: (err: any, data?: DeleteComponentCommandOutput) => void
  ): void;
  deleteComponent(
    args: DeleteComponentCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: DeleteComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFormCommand}
   */
  deleteForm(
    args: DeleteFormCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<DeleteFormCommandOutput>;
  deleteForm(
    args: DeleteFormCommandInput,
    cb: (err: any, data?: DeleteFormCommandOutput) => void
  ): void;
  deleteForm(
    args: DeleteFormCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: DeleteFormCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteThemeCommand}
   */
  deleteTheme(
    args: DeleteThemeCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<DeleteThemeCommandOutput>;
  deleteTheme(
    args: DeleteThemeCommandInput,
    cb: (err: any, data?: DeleteThemeCommandOutput) => void
  ): void;
  deleteTheme(
    args: DeleteThemeCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: DeleteThemeCommandOutput) => void
  ): void;

  /**
   * @see {@link ExchangeCodeForTokenCommand}
   */
  exchangeCodeForToken(
    args: ExchangeCodeForTokenCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ExchangeCodeForTokenCommandOutput>;
  exchangeCodeForToken(
    args: ExchangeCodeForTokenCommandInput,
    cb: (err: any, data?: ExchangeCodeForTokenCommandOutput) => void
  ): void;
  exchangeCodeForToken(
    args: ExchangeCodeForTokenCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ExchangeCodeForTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportComponentsCommand}
   */
  exportComponents(
    args: ExportComponentsCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ExportComponentsCommandOutput>;
  exportComponents(
    args: ExportComponentsCommandInput,
    cb: (err: any, data?: ExportComponentsCommandOutput) => void
  ): void;
  exportComponents(
    args: ExportComponentsCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ExportComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportFormsCommand}
   */
  exportForms(
    args: ExportFormsCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ExportFormsCommandOutput>;
  exportForms(
    args: ExportFormsCommandInput,
    cb: (err: any, data?: ExportFormsCommandOutput) => void
  ): void;
  exportForms(
    args: ExportFormsCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ExportFormsCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportThemesCommand}
   */
  exportThemes(
    args: ExportThemesCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ExportThemesCommandOutput>;
  exportThemes(
    args: ExportThemesCommandInput,
    cb: (err: any, data?: ExportThemesCommandOutput) => void
  ): void;
  exportThemes(
    args: ExportThemesCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ExportThemesCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCodegenJobCommand}
   */
  getCodegenJob(
    args: GetCodegenJobCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<GetCodegenJobCommandOutput>;
  getCodegenJob(
    args: GetCodegenJobCommandInput,
    cb: (err: any, data?: GetCodegenJobCommandOutput) => void
  ): void;
  getCodegenJob(
    args: GetCodegenJobCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: GetCodegenJobCommandOutput) => void
  ): void;

  /**
   * @see {@link GetComponentCommand}
   */
  getComponent(
    args: GetComponentCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<GetComponentCommandOutput>;
  getComponent(
    args: GetComponentCommandInput,
    cb: (err: any, data?: GetComponentCommandOutput) => void
  ): void;
  getComponent(
    args: GetComponentCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: GetComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link GetFormCommand}
   */
  getForm(
    args: GetFormCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<GetFormCommandOutput>;
  getForm(
    args: GetFormCommandInput,
    cb: (err: any, data?: GetFormCommandOutput) => void
  ): void;
  getForm(
    args: GetFormCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: GetFormCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMetadataCommand}
   */
  getMetadata(
    args: GetMetadataCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<GetMetadataCommandOutput>;
  getMetadata(
    args: GetMetadataCommandInput,
    cb: (err: any, data?: GetMetadataCommandOutput) => void
  ): void;
  getMetadata(
    args: GetMetadataCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: GetMetadataCommandOutput) => void
  ): void;

  /**
   * @see {@link GetThemeCommand}
   */
  getTheme(
    args: GetThemeCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<GetThemeCommandOutput>;
  getTheme(
    args: GetThemeCommandInput,
    cb: (err: any, data?: GetThemeCommandOutput) => void
  ): void;
  getTheme(
    args: GetThemeCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: GetThemeCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCodegenJobsCommand}
   */
  listCodegenJobs(
    args: ListCodegenJobsCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ListCodegenJobsCommandOutput>;
  listCodegenJobs(
    args: ListCodegenJobsCommandInput,
    cb: (err: any, data?: ListCodegenJobsCommandOutput) => void
  ): void;
  listCodegenJobs(
    args: ListCodegenJobsCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ListCodegenJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListComponentsCommand}
   */
  listComponents(
    args: ListComponentsCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ListComponentsCommandOutput>;
  listComponents(
    args: ListComponentsCommandInput,
    cb: (err: any, data?: ListComponentsCommandOutput) => void
  ): void;
  listComponents(
    args: ListComponentsCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ListComponentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFormsCommand}
   */
  listForms(
    args: ListFormsCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ListFormsCommandOutput>;
  listForms(
    args: ListFormsCommandInput,
    cb: (err: any, data?: ListFormsCommandOutput) => void
  ): void;
  listForms(
    args: ListFormsCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ListFormsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListThemesCommand}
   */
  listThemes(
    args: ListThemesCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<ListThemesCommandOutput>;
  listThemes(
    args: ListThemesCommandInput,
    cb: (err: any, data?: ListThemesCommandOutput) => void
  ): void;
  listThemes(
    args: ListThemesCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: ListThemesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutMetadataFlagCommand}
   */
  putMetadataFlag(
    args: PutMetadataFlagCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<PutMetadataFlagCommandOutput>;
  putMetadataFlag(
    args: PutMetadataFlagCommandInput,
    cb: (err: any, data?: PutMetadataFlagCommandOutput) => void
  ): void;
  putMetadataFlag(
    args: PutMetadataFlagCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: PutMetadataFlagCommandOutput) => void
  ): void;

  /**
   * @see {@link RefreshTokenCommand}
   */
  refreshToken(
    args: RefreshTokenCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<RefreshTokenCommandOutput>;
  refreshToken(
    args: RefreshTokenCommandInput,
    cb: (err: any, data?: RefreshTokenCommandOutput) => void
  ): void;
  refreshToken(
    args: RefreshTokenCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: RefreshTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link StartCodegenJobCommand}
   */
  startCodegenJob(
    args: StartCodegenJobCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<StartCodegenJobCommandOutput>;
  startCodegenJob(
    args: StartCodegenJobCommandInput,
    cb: (err: any, data?: StartCodegenJobCommandOutput) => void
  ): void;
  startCodegenJob(
    args: StartCodegenJobCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: StartCodegenJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateComponentCommand}
   */
  updateComponent(
    args: UpdateComponentCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<UpdateComponentCommandOutput>;
  updateComponent(
    args: UpdateComponentCommandInput,
    cb: (err: any, data?: UpdateComponentCommandOutput) => void
  ): void;
  updateComponent(
    args: UpdateComponentCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: UpdateComponentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateFormCommand}
   */
  updateForm(
    args: UpdateFormCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<UpdateFormCommandOutput>;
  updateForm(
    args: UpdateFormCommandInput,
    cb: (err: any, data?: UpdateFormCommandOutput) => void
  ): void;
  updateForm(
    args: UpdateFormCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: UpdateFormCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateThemeCommand}
   */
  updateTheme(
    args: UpdateThemeCommandInput,
    options?: AmplifyUIBuilderRequestOptions
  ): Promise<UpdateThemeCommandOutput>;
  updateTheme(
    args: UpdateThemeCommandInput,
    cb: (err: any, data?: UpdateThemeCommandOutput) => void
  ): void;
  updateTheme(
    args: UpdateThemeCommandInput,
    options: AmplifyUIBuilderRequestOptions,
    cb: (err: any, data?: UpdateThemeCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ExportComponentsCommandOutput}.
   */
  paginateExportComponents(
    args: ExportComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ExportComponentsCommandOutput, NonNullable<ExportComponentsCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ExportFormsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ExportFormsCommandOutput}.
   */
  paginateExportForms(
    args: ExportFormsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ExportFormsCommandOutput, NonNullable<ExportFormsCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ExportThemesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ExportThemesCommandOutput}.
   */
  paginateExportThemes(
    args: ExportThemesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ExportThemesCommandOutput, NonNullable<ExportThemesCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ListCodegenJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCodegenJobsCommandOutput}.
   */
  paginateListCodegenJobs(
    args: ListCodegenJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCodegenJobsCommandOutput, NonNullable<ListCodegenJobsCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ListComponentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListComponentsCommandOutput}.
   */
  paginateListComponents(
    args: ListComponentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ListFormsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFormsCommandOutput}.
   */
  paginateListForms(
    args: ListFormsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFormsCommandOutput, NonNullable<ListFormsCommandOutput["entities"]>[number]>;

  /**
   * @see {@link ListThemesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListThemesCommandOutput}.
   */
  paginateListThemes(
    args: ListThemesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListThemesCommandOutput, NonNullable<ListThemesCommandOutput["entities"]>[number]>;
}

/**
 * The Amplify UI Builder API provides a programmatic interface for creating and configuring user interface (UI) component libraries and
 * themes for use in your Amplify applications. You can then connect these UI components to an application's backend Amazon Web Services
 * resources.
 *
 * You can also use the Amplify Studio visual designer to create UI components and model data for an app. For more information, see
 * [Introduction](https://docs.amplify.aws/console/adminui/intro) in the *Amplify Docs*.
 *
 * The Amplify Framework is a comprehensive set of SDKs, libraries, tools, and documentation for client app development. For more
 * information, see the [Amplify Framework](https://docs.amplify.aws/). For more information about deploying an Amplify application to
 * Amazon Web Services, see the [Amplify User Guide](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html).
 *
 * @public
 */
export class AmplifyUIBuilder extends AmplifyUIBuilderClient implements AmplifyUIBuilder {}
createAggregatedClient(commands, AmplifyUIBuilder, { paginators });
