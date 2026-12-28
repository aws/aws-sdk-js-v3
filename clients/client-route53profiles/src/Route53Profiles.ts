// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateProfileCommandInput,
  type AssociateProfileCommandOutput,
  AssociateProfileCommand,
} from "./commands/AssociateProfileCommand";
import {
  type AssociateResourceToProfileCommandInput,
  type AssociateResourceToProfileCommandOutput,
  AssociateResourceToProfileCommand,
} from "./commands/AssociateResourceToProfileCommand";
import {
  type CreateProfileCommandInput,
  type CreateProfileCommandOutput,
  CreateProfileCommand,
} from "./commands/CreateProfileCommand";
import {
  type DeleteProfileCommandInput,
  type DeleteProfileCommandOutput,
  DeleteProfileCommand,
} from "./commands/DeleteProfileCommand";
import {
  type DisassociateProfileCommandInput,
  type DisassociateProfileCommandOutput,
  DisassociateProfileCommand,
} from "./commands/DisassociateProfileCommand";
import {
  type DisassociateResourceFromProfileCommandInput,
  type DisassociateResourceFromProfileCommandOutput,
  DisassociateResourceFromProfileCommand,
} from "./commands/DisassociateResourceFromProfileCommand";
import {
  type GetProfileAssociationCommandInput,
  type GetProfileAssociationCommandOutput,
  GetProfileAssociationCommand,
} from "./commands/GetProfileAssociationCommand";
import {
  type GetProfileCommandInput,
  type GetProfileCommandOutput,
  GetProfileCommand,
} from "./commands/GetProfileCommand";
import {
  type GetProfileResourceAssociationCommandInput,
  type GetProfileResourceAssociationCommandOutput,
  GetProfileResourceAssociationCommand,
} from "./commands/GetProfileResourceAssociationCommand";
import {
  type ListProfileAssociationsCommandInput,
  type ListProfileAssociationsCommandOutput,
  ListProfileAssociationsCommand,
} from "./commands/ListProfileAssociationsCommand";
import {
  type ListProfileResourceAssociationsCommandInput,
  type ListProfileResourceAssociationsCommandOutput,
  ListProfileResourceAssociationsCommand,
} from "./commands/ListProfileResourceAssociationsCommand";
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
  type UpdateProfileAssociationCommandInput,
  type UpdateProfileAssociationCommandOutput,
  UpdateProfileAssociationCommand,
} from "./commands/UpdateProfileAssociationCommand";
import {
  type UpdateProfileResourceAssociationCommandInput,
  type UpdateProfileResourceAssociationCommandOutput,
  UpdateProfileResourceAssociationCommand,
} from "./commands/UpdateProfileResourceAssociationCommand";
import { paginateListProfileAssociations } from "./pagination/ListProfileAssociationsPaginator";
import { paginateListProfileResourceAssociations } from "./pagination/ListProfileResourceAssociationsPaginator";
import { paginateListProfiles } from "./pagination/ListProfilesPaginator";
import { Route53ProfilesClient } from "./Route53ProfilesClient";

const commands = {
  AssociateProfileCommand,
  AssociateResourceToProfileCommand,
  CreateProfileCommand,
  DeleteProfileCommand,
  DisassociateProfileCommand,
  DisassociateResourceFromProfileCommand,
  GetProfileCommand,
  GetProfileAssociationCommand,
  GetProfileResourceAssociationCommand,
  ListProfileAssociationsCommand,
  ListProfileResourceAssociationsCommand,
  ListProfilesCommand,
  ListTagsForResourceCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateProfileAssociationCommand,
  UpdateProfileResourceAssociationCommand,
};
const paginators = {
  paginateListProfileAssociations,
  paginateListProfileResourceAssociations,
  paginateListProfiles,
};

/**
 * @public
 */
export interface Route53ProfilesRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface Route53Profiles {
  /**
   * @see {@link AssociateProfileCommand}
   */
  associateProfile(
    args: AssociateProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<AssociateProfileCommandOutput>;
  associateProfile(
    args: AssociateProfileCommandInput,
    cb: (err: any, data?: AssociateProfileCommandOutput) => void
  ): void;
  associateProfile(
    args: AssociateProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: AssociateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateResourceToProfileCommand}
   */
  associateResourceToProfile(
    args: AssociateResourceToProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<AssociateResourceToProfileCommandOutput>;
  associateResourceToProfile(
    args: AssociateResourceToProfileCommandInput,
    cb: (err: any, data?: AssociateResourceToProfileCommandOutput) => void
  ): void;
  associateResourceToProfile(
    args: AssociateResourceToProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: AssociateResourceToProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateProfileCommand}
   */
  createProfile(
    args: CreateProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<CreateProfileCommandOutput>;
  createProfile(
    args: CreateProfileCommandInput,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;
  createProfile(
    args: CreateProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: CreateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteProfileCommand}
   */
  deleteProfile(
    args: DeleteProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<DeleteProfileCommandOutput>;
  deleteProfile(
    args: DeleteProfileCommandInput,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;
  deleteProfile(
    args: DeleteProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: DeleteProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateProfileCommand}
   */
  disassociateProfile(
    args: DisassociateProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<DisassociateProfileCommandOutput>;
  disassociateProfile(
    args: DisassociateProfileCommandInput,
    cb: (err: any, data?: DisassociateProfileCommandOutput) => void
  ): void;
  disassociateProfile(
    args: DisassociateProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: DisassociateProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateResourceFromProfileCommand}
   */
  disassociateResourceFromProfile(
    args: DisassociateResourceFromProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<DisassociateResourceFromProfileCommandOutput>;
  disassociateResourceFromProfile(
    args: DisassociateResourceFromProfileCommandInput,
    cb: (err: any, data?: DisassociateResourceFromProfileCommandOutput) => void
  ): void;
  disassociateResourceFromProfile(
    args: DisassociateResourceFromProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: DisassociateResourceFromProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileCommand}
   */
  getProfile(
    args: GetProfileCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<GetProfileCommandOutput>;
  getProfile(
    args: GetProfileCommandInput,
    cb: (err: any, data?: GetProfileCommandOutput) => void
  ): void;
  getProfile(
    args: GetProfileCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: GetProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileAssociationCommand}
   */
  getProfileAssociation(
    args: GetProfileAssociationCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<GetProfileAssociationCommandOutput>;
  getProfileAssociation(
    args: GetProfileAssociationCommandInput,
    cb: (err: any, data?: GetProfileAssociationCommandOutput) => void
  ): void;
  getProfileAssociation(
    args: GetProfileAssociationCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: GetProfileAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProfileResourceAssociationCommand}
   */
  getProfileResourceAssociation(
    args: GetProfileResourceAssociationCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<GetProfileResourceAssociationCommandOutput>;
  getProfileResourceAssociation(
    args: GetProfileResourceAssociationCommandInput,
    cb: (err: any, data?: GetProfileResourceAssociationCommandOutput) => void
  ): void;
  getProfileResourceAssociation(
    args: GetProfileResourceAssociationCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: GetProfileResourceAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfileAssociationsCommand}
   */
  listProfileAssociations(): Promise<ListProfileAssociationsCommandOutput>;
  listProfileAssociations(
    args: ListProfileAssociationsCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<ListProfileAssociationsCommandOutput>;
  listProfileAssociations(
    args: ListProfileAssociationsCommandInput,
    cb: (err: any, data?: ListProfileAssociationsCommandOutput) => void
  ): void;
  listProfileAssociations(
    args: ListProfileAssociationsCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: ListProfileAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfileResourceAssociationsCommand}
   */
  listProfileResourceAssociations(
    args: ListProfileResourceAssociationsCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<ListProfileResourceAssociationsCommandOutput>;
  listProfileResourceAssociations(
    args: ListProfileResourceAssociationsCommandInput,
    cb: (err: any, data?: ListProfileResourceAssociationsCommandOutput) => void
  ): void;
  listProfileResourceAssociations(
    args: ListProfileResourceAssociationsCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: ListProfileResourceAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfilesCommand}
   */
  listProfiles(): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<ListProfilesCommandOutput>;
  listProfiles(
    args: ListProfilesCommandInput,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;
  listProfiles(
    args: ListProfilesCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: ListProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileAssociationCommand}
   */
  updateProfileAssociation(
    args: UpdateProfileAssociationCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<UpdateProfileAssociationCommandOutput>;
  updateProfileAssociation(
    args: UpdateProfileAssociationCommandInput,
    cb: (err: any, data?: UpdateProfileAssociationCommandOutput) => void
  ): void;
  updateProfileAssociation(
    args: UpdateProfileAssociationCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: UpdateProfileAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateProfileResourceAssociationCommand}
   */
  updateProfileResourceAssociation(
    args: UpdateProfileResourceAssociationCommandInput,
    options?: Route53ProfilesRequestOptions
  ): Promise<UpdateProfileResourceAssociationCommandOutput>;
  updateProfileResourceAssociation(
    args: UpdateProfileResourceAssociationCommandInput,
    cb: (err: any, data?: UpdateProfileResourceAssociationCommandOutput) => void
  ): void;
  updateProfileResourceAssociation(
    args: UpdateProfileResourceAssociationCommandInput,
    options: Route53ProfilesRequestOptions,
    cb: (err: any, data?: UpdateProfileResourceAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListProfileAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfileAssociationsCommandOutput}.
   */
  paginateListProfileAssociations(
    args?: ListProfileAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfileAssociationsCommandOutput, NonNullable<ListProfileAssociationsCommandOutput["ProfileAssociations"]>[number]>;

  /**
   * @see {@link ListProfileResourceAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfileResourceAssociationsCommandOutput}.
   */
  paginateListProfileResourceAssociations(
    args: ListProfileResourceAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfileResourceAssociationsCommandOutput, NonNullable<ListProfileResourceAssociationsCommandOutput["ProfileResourceAssociations"]>[number]>;

  /**
   * @see {@link ListProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListProfilesCommandOutput}.
   */
  paginateListProfiles(
    args?: ListProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["ProfileSummaries"]>[number]>;
}

/**
 * With Amazon Route 53 Profiles you can share Route 53 configurations with VPCs and Amazon Web Services accounts
 *
 * @public
 */
export class Route53Profiles extends Route53ProfilesClient implements Route53Profiles {}
createAggregatedClient(commands, Route53Profiles, { paginators });
