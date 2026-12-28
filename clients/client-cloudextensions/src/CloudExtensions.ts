// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { CloudExtensionsClient } from "./CloudExtensionsClient";
import {
  type CreateProfileCommandInput,
  type CreateProfileCommandOutput,
  CreateProfileCommand,
} from "./commands/CreateProfileCommand";
import {
  type CreateProfileEntryCommandInput,
  type CreateProfileEntryCommandOutput,
  CreateProfileEntryCommand,
} from "./commands/CreateProfileEntryCommand";
import {
  type DeleteProfileCommandInput,
  type DeleteProfileCommandOutput,
  DeleteProfileCommand,
} from "./commands/DeleteProfileCommand";
import {
  type DeleteProfileEntryCommandInput,
  type DeleteProfileEntryCommandOutput,
  DeleteProfileEntryCommand,
} from "./commands/DeleteProfileEntryCommand";
import {
  type GetExtensionCommandInput,
  type GetExtensionCommandOutput,
  GetExtensionCommand,
} from "./commands/GetExtensionCommand";
import {
  type GetProfileCommandInput,
  type GetProfileCommandOutput,
  GetProfileCommand,
} from "./commands/GetProfileCommand";
import {
  type GetProfileEntryCommandInput,
  type GetProfileEntryCommandOutput,
  GetProfileEntryCommand,
} from "./commands/GetProfileEntryCommand";
import {
  type ListExtensionsCommandInput,
  type ListExtensionsCommandOutput,
  ListExtensionsCommand,
} from "./commands/ListExtensionsCommand";
import {
  type ListExtensionVersionsCommandInput,
  type ListExtensionVersionsCommandOutput,
  ListExtensionVersionsCommand,
} from "./commands/ListExtensionVersionsCommand";
import {
  type ListProfileEntriesCommandInput,
  type ListProfileEntriesCommandOutput,
  ListProfileEntriesCommand,
} from "./commands/ListProfileEntriesCommand";
import {
  type ListProfilesCommandInput,
  type ListProfilesCommandOutput,
  ListProfilesCommand,
} from "./commands/ListProfilesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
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
  type UpdateProfileCommandInput,
  type UpdateProfileCommandOutput,
  UpdateProfileCommand,
} from "./commands/UpdateProfileCommand";
import {
  type UpdateProfileEntryCommandInput,
  type UpdateProfileEntryCommandOutput,
  UpdateProfileEntryCommand,
} from "./commands/UpdateProfileEntryCommand";
import { paginateListExtensions } from "./pagination/ListExtensionsPaginator";
import { paginateListExtensionVersions } from "./pagination/ListExtensionVersionsPaginator";
import { paginateListProfileEntries } from "./pagination/ListProfileEntriesPaginator";
import { paginateListProfiles } from "./pagination/ListProfilesPaginator";

const commands = {
  CreateProfileCommand,
  CreateProfileEntryCommand,
  DeleteProfileCommand,
  DeleteProfileEntryCommand,
  GetExtensionCommand,
  GetProfileCommand,
  GetProfileEntryCommand,
  ListExtensionsCommand,
  ListExtensionVersionsCommand,
  ListProfileEntriesCommand,
  ListProfilesCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateProfileCommand,
  UpdateProfileEntryCommand,
};
const paginators = {
  paginateListExtensions,
  paginateListExtensionVersions,
  paginateListProfileEntries,
  paginateListProfiles,
};

/**
 * @public
 */
export interface CloudExtensionsRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CloudExtensions {
  /**
   * @see {@link CreateProfileCommand}
   */
  createProfile(
    args: CreateProfileCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<CreateProfileCommandOutput>;
  createProfile(
    args: CreateProfileCommandInput,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;
  createProfile(
    args: CreateProfileCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProfileEntryCommand}
   */
  createProfileEntry(
    args: CreateProfileEntryCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<CreateProfileEntryCommandOutput>;
  createProfileEntry(
    args: CreateProfileEntryCommandInput,
    cb: (err: any, data?: CreateProfileEntryCommandOutput) => void
  ): void;
  createProfileEntry(
    args: CreateProfileEntryCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: CreateProfileEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProfileCommand}
   */
  deleteProfile(
    args: DeleteProfileCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<DeleteProfileCommandOutput>;
  deleteProfile(
    args: DeleteProfileCommandInput,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;
  deleteProfile(
    args: DeleteProfileCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProfileEntryCommand}
   */
  deleteProfileEntry(
    args: DeleteProfileEntryCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<DeleteProfileEntryCommandOutput>;
  deleteProfileEntry(
    args: DeleteProfileEntryCommandInput,
    cb: (err: any, data?: DeleteProfileEntryCommandOutput) => void
  ): void;
  deleteProfileEntry(
    args: DeleteProfileEntryCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: DeleteProfileEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link GetExtensionCommand}
   */
  getExtension(
    args: GetExtensionCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<GetExtensionCommandOutput>;
  getExtension(
    args: GetExtensionCommandInput,
    cb: (err: any, data?: GetExtensionCommandOutput) => void
  ): void;
  getExtension(
    args: GetExtensionCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: GetExtensionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileCommand}
   */
  getProfile(
    args: GetProfileCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<GetProfileCommandOutput>;
  getProfile(
    args: GetProfileCommandInput,
    cb: (err: any, data?: GetProfileCommandOutput) => void
  ): void;
  getProfile(
    args: GetProfileCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: GetProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileEntryCommand}
   */
  getProfileEntry(
    args: GetProfileEntryCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<GetProfileEntryCommandOutput>;
  getProfileEntry(
    args: GetProfileEntryCommandInput,
    cb: (err: any, data?: GetProfileEntryCommandOutput) => void
  ): void;
  getProfileEntry(
    args: GetProfileEntryCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: GetProfileEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExtensionsCommand}
   */
  listExtensions(): Promise<ListExtensionsCommandOutput>;
  listExtensions(
    args: ListExtensionsCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<ListExtensionsCommandOutput>;
  listExtensions(
    args: ListExtensionsCommandInput,
    cb: (err: any, data?: ListExtensionsCommandOutput) => void
  ): void;
  listExtensions(
    args: ListExtensionsCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: ListExtensionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExtensionVersionsCommand}
   */
  listExtensionVersions(
    args: ListExtensionVersionsCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<ListExtensionVersionsCommandOutput>;
  listExtensionVersions(
    args: ListExtensionVersionsCommandInput,
    cb: (err: any, data?: ListExtensionVersionsCommandOutput) => void
  ): void;
  listExtensionVersions(
    args: ListExtensionVersionsCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: ListExtensionVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfileEntriesCommand}
   */
  listProfileEntries(
    args: ListProfileEntriesCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<ListProfileEntriesCommandOutput>;
  listProfileEntries(
    args: ListProfileEntriesCommandInput,
    cb: (err: any, data?: ListProfileEntriesCommandOutput) => void
  ): void;
  listProfileEntries(
    args: ListProfileEntriesCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: ListProfileEntriesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfilesCommand}
   */
  listProfiles(): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;
  listProfiles(
    args: ListProfilesCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileCommand}
   */
  updateProfile(
    args: UpdateProfileCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<UpdateProfileCommandOutput>;
  updateProfile(
    args: UpdateProfileCommandInput,
    cb: (err: any, data?: UpdateProfileCommandOutput) => void
  ): void;
  updateProfile(
    args: UpdateProfileCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: UpdateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileEntryCommand}
   */
  updateProfileEntry(
    args: UpdateProfileEntryCommandInput,
    options?: CloudExtensionsRequestOptions
  ): Promise<UpdateProfileEntryCommandOutput>;
  updateProfileEntry(
    args: UpdateProfileEntryCommandInput,
    cb: (err: any, data?: UpdateProfileEntryCommandOutput) => void
  ): void;
  updateProfileEntry(
    args: UpdateProfileEntryCommandInput,
    options: CloudExtensionsRequestOptions,
    cb: (err: any, data?: UpdateProfileEntryCommandOutput) => void
  ): void;

  /**
   * @see {@link ListExtensionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExtensionsCommandOutput}.
   */
  paginateListExtensions(
    args?: ListExtensionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExtensionsCommandOutput, NonNullable<ListExtensionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListExtensionVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListExtensionVersionsCommandOutput}.
   */
  paginateListExtensionVersions(
    args: ListExtensionVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListExtensionVersionsCommandOutput, NonNullable<ListExtensionVersionsCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListProfileEntriesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfileEntriesCommandOutput}.
   */
  paginateListProfileEntries(
    args: ListProfileEntriesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfileEntriesCommandOutput, NonNullable<ListProfileEntriesCommandOutput["items"]>[number]>;

  /**
   * @see {@link ListProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfilesCommandOutput}.
   */
  paginateListProfiles(
    args?: ListProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["items"]>[number]>;
}

/**
 * AWS Cloud Extensions runs extensions on your hosts. An extension is a WebAssembly module that an AWS service publishes, and the Cloud
 * Extensions Runtime runs it on a host and serves it to local clients. Use this API to find released extensions, add them to profiles as
 * profile entries, and configure each entry's version policy, settings, approved capabilities, and authentication. A Cloud Extensions
 * Runtime syncs one profile and runs that profile's entries.
 * @public
 */
export class CloudExtensions extends CloudExtensionsClient implements CloudExtensions {}
createAggregatedClient(commands, CloudExtensions, { paginators });
