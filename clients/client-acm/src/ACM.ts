// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { ACMClient } from "./ACMClient";
import {
  type AddTagsToCertificateCommandInput,
  type AddTagsToCertificateCommandOutput,
  AddTagsToCertificateCommand,
} from "./commands/AddTagsToCertificateCommand";
import {
  type CreateAcmeDomainValidationCommandInput,
  type CreateAcmeDomainValidationCommandOutput,
  CreateAcmeDomainValidationCommand,
} from "./commands/CreateAcmeDomainValidationCommand";
import {
  type CreateAcmeEndpointCommandInput,
  type CreateAcmeEndpointCommandOutput,
  CreateAcmeEndpointCommand,
} from "./commands/CreateAcmeEndpointCommand";
import {
  type CreateAcmeExternalAccountBindingCommandInput,
  type CreateAcmeExternalAccountBindingCommandOutput,
  CreateAcmeExternalAccountBindingCommand,
} from "./commands/CreateAcmeExternalAccountBindingCommand";
import {
  type DeleteAcmeDomainValidationCommandInput,
  type DeleteAcmeDomainValidationCommandOutput,
  DeleteAcmeDomainValidationCommand,
} from "./commands/DeleteAcmeDomainValidationCommand";
import {
  type DeleteAcmeEndpointCommandInput,
  type DeleteAcmeEndpointCommandOutput,
  DeleteAcmeEndpointCommand,
} from "./commands/DeleteAcmeEndpointCommand";
import {
  type DeleteAcmeExternalAccountBindingCommandInput,
  type DeleteAcmeExternalAccountBindingCommandOutput,
  DeleteAcmeExternalAccountBindingCommand,
} from "./commands/DeleteAcmeExternalAccountBindingCommand";
import {
  type DeleteCertificateCommandInput,
  type DeleteCertificateCommandOutput,
  DeleteCertificateCommand,
} from "./commands/DeleteCertificateCommand";
import {
  type DeleteMemberCertificateAuthorityCommandInput,
  type DeleteMemberCertificateAuthorityCommandOutput,
  DeleteMemberCertificateAuthorityCommand,
} from "./commands/DeleteMemberCertificateAuthorityCommand";
import {
  type DeleteMemberCertificateCommandInput,
  type DeleteMemberCertificateCommandOutput,
  DeleteMemberCertificateCommand,
} from "./commands/DeleteMemberCertificateCommand";
import {
  type DescribeAcmeAccountCommandInput,
  type DescribeAcmeAccountCommandOutput,
  DescribeAcmeAccountCommand,
} from "./commands/DescribeAcmeAccountCommand";
import {
  type DescribeAcmeDomainValidationCommandInput,
  type DescribeAcmeDomainValidationCommandOutput,
  DescribeAcmeDomainValidationCommand,
} from "./commands/DescribeAcmeDomainValidationCommand";
import {
  type DescribeAcmeEndpointCommandInput,
  type DescribeAcmeEndpointCommandOutput,
  DescribeAcmeEndpointCommand,
} from "./commands/DescribeAcmeEndpointCommand";
import {
  type DescribeAcmeExternalAccountBindingCommandInput,
  type DescribeAcmeExternalAccountBindingCommandOutput,
  DescribeAcmeExternalAccountBindingCommand,
} from "./commands/DescribeAcmeExternalAccountBindingCommand";
import {
  type DescribeCertificateCommandInput,
  type DescribeCertificateCommandOutput,
  DescribeCertificateCommand,
} from "./commands/DescribeCertificateCommand";
import {
  type ExportCertificateCommandInput,
  type ExportCertificateCommandOutput,
  ExportCertificateCommand,
} from "./commands/ExportCertificateCommand";
import {
  type GetAccountConfigurationCommandInput,
  type GetAccountConfigurationCommandOutput,
  GetAccountConfigurationCommand,
} from "./commands/GetAccountConfigurationCommand";
import {
  type GetAcmeExternalAccountBindingCredentialsCommandInput,
  type GetAcmeExternalAccountBindingCredentialsCommandOutput,
  GetAcmeExternalAccountBindingCredentialsCommand,
} from "./commands/GetAcmeExternalAccountBindingCredentialsCommand";
import {
  type GetCertificateCommandInput,
  type GetCertificateCommandOutput,
  GetCertificateCommand,
} from "./commands/GetCertificateCommand";
import {
  type GetInventoryConfigurationCommandInput,
  type GetInventoryConfigurationCommandOutput,
  GetInventoryConfigurationCommand,
} from "./commands/GetInventoryConfigurationCommand";
import {
  type GetInventoryInsightsCommandInput,
  type GetInventoryInsightsCommandOutput,
  GetInventoryInsightsCommand,
} from "./commands/GetInventoryInsightsCommand";
import {
  type ImportCertificateCommandInput,
  type ImportCertificateCommandOutput,
  ImportCertificateCommand,
} from "./commands/ImportCertificateCommand";
import {
  type ListAcmeAccountsCommandInput,
  type ListAcmeAccountsCommandOutput,
  ListAcmeAccountsCommand,
} from "./commands/ListAcmeAccountsCommand";
import {
  type ListAcmeDomainValidationsCommandInput,
  type ListAcmeDomainValidationsCommandOutput,
  ListAcmeDomainValidationsCommand,
} from "./commands/ListAcmeDomainValidationsCommand";
import {
  type ListAcmeEndpointsCommandInput,
  type ListAcmeEndpointsCommandOutput,
  ListAcmeEndpointsCommand,
} from "./commands/ListAcmeEndpointsCommand";
import {
  type ListAcmeExternalAccountBindingsCommandInput,
  type ListAcmeExternalAccountBindingsCommandOutput,
  ListAcmeExternalAccountBindingsCommand,
} from "./commands/ListAcmeExternalAccountBindingsCommand";
import {
  type ListCertificateDomainValidationsCommandInput,
  type ListCertificateDomainValidationsCommandOutput,
  ListCertificateDomainValidationsCommand,
} from "./commands/ListCertificateDomainValidationsCommand";
import {
  type ListCertificatesCommandInput,
  type ListCertificatesCommandOutput,
  ListCertificatesCommand,
} from "./commands/ListCertificatesCommand";
import {
  type ListInventoryFindingsCommandInput,
  type ListInventoryFindingsCommandOutput,
  ListInventoryFindingsCommand,
} from "./commands/ListInventoryFindingsCommand";
import {
  type ListInventoryRelatedResourcesCommandInput,
  type ListInventoryRelatedResourcesCommandOutput,
  ListInventoryRelatedResourcesCommand,
} from "./commands/ListInventoryRelatedResourcesCommand";
import {
  type ListInventoryUsagesCommandInput,
  type ListInventoryUsagesCommandOutput,
  ListInventoryUsagesCommand,
} from "./commands/ListInventoryUsagesCommand";
import {
  type ListTagsForCertificateCommandInput,
  type ListTagsForCertificateCommandOutput,
  ListTagsForCertificateCommand,
} from "./commands/ListTagsForCertificateCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type PutAccountConfigurationCommandInput,
  type PutAccountConfigurationCommandOutput,
  PutAccountConfigurationCommand,
} from "./commands/PutAccountConfigurationCommand";
import {
  type PutInventoryConfigurationCommandInput,
  type PutInventoryConfigurationCommandOutput,
  PutInventoryConfigurationCommand,
} from "./commands/PutInventoryConfigurationCommand";
import {
  type RemoveTagsFromCertificateCommandInput,
  type RemoveTagsFromCertificateCommandOutput,
  RemoveTagsFromCertificateCommand,
} from "./commands/RemoveTagsFromCertificateCommand";
import {
  type RenewCertificateCommandInput,
  type RenewCertificateCommandOutput,
  RenewCertificateCommand,
} from "./commands/RenewCertificateCommand";
import {
  type RenewMemberCertificateCommandInput,
  type RenewMemberCertificateCommandOutput,
  RenewMemberCertificateCommand,
} from "./commands/RenewMemberCertificateCommand";
import {
  type RequestCertificateCommandInput,
  type RequestCertificateCommandOutput,
  RequestCertificateCommand,
} from "./commands/RequestCertificateCommand";
import {
  type ResendValidationEmailCommandInput,
  type ResendValidationEmailCommandOutput,
  ResendValidationEmailCommand,
} from "./commands/ResendValidationEmailCommand";
import {
  type RestoreMemberCertificateAuthorityCommandInput,
  type RestoreMemberCertificateAuthorityCommandOutput,
  RestoreMemberCertificateAuthorityCommand,
} from "./commands/RestoreMemberCertificateAuthorityCommand";
import {
  type RevokeAcmeAccountCommandInput,
  type RevokeAcmeAccountCommandOutput,
  RevokeAcmeAccountCommand,
} from "./commands/RevokeAcmeAccountCommand";
import {
  type RevokeAcmeExternalAccountBindingCommandInput,
  type RevokeAcmeExternalAccountBindingCommandOutput,
  RevokeAcmeExternalAccountBindingCommand,
} from "./commands/RevokeAcmeExternalAccountBindingCommand";
import {
  type RevokeCertificateCommandInput,
  type RevokeCertificateCommandOutput,
  RevokeCertificateCommand,
} from "./commands/RevokeCertificateCommand";
import {
  type RevokeMemberCertificateCommandInput,
  type RevokeMemberCertificateCommandOutput,
  RevokeMemberCertificateCommand,
} from "./commands/RevokeMemberCertificateCommand";
import {
  type RevokeMemberIssuedCertificateCommandInput,
  type RevokeMemberIssuedCertificateCommandOutput,
  RevokeMemberIssuedCertificateCommand,
} from "./commands/RevokeMemberIssuedCertificateCommand";
import {
  type SearchCertificatesCommandInput,
  type SearchCertificatesCommandOutput,
  SearchCertificatesCommand,
} from "./commands/SearchCertificatesCommand";
import {
  type SearchInventoryCommandInput,
  type SearchInventoryCommandOutput,
  SearchInventoryCommand,
} from "./commands/SearchInventoryCommand";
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
  type UpdateAcmeDomainValidationCommandInput,
  type UpdateAcmeDomainValidationCommandOutput,
  UpdateAcmeDomainValidationCommand,
} from "./commands/UpdateAcmeDomainValidationCommand";
import {
  type UpdateAcmeEndpointCommandInput,
  type UpdateAcmeEndpointCommandOutput,
  UpdateAcmeEndpointCommand,
} from "./commands/UpdateAcmeEndpointCommand";
import {
  type UpdateCertificateOptionsCommandInput,
  type UpdateCertificateOptionsCommandOutput,
  UpdateCertificateOptionsCommand,
} from "./commands/UpdateCertificateOptionsCommand";
import {
  type UpdateMemberCertificateAuthorityCommandInput,
  type UpdateMemberCertificateAuthorityCommandOutput,
  UpdateMemberCertificateAuthorityCommand,
} from "./commands/UpdateMemberCertificateAuthorityCommand";
import {
  type UpdateMemberCertificateOptionsCommandInput,
  type UpdateMemberCertificateOptionsCommandOutput,
  UpdateMemberCertificateOptionsCommand,
} from "./commands/UpdateMemberCertificateOptionsCommand";
import type { ACMServiceException } from "./models/ACMServiceException";
import type { ResourceNotFoundException } from "./models/errors";
import { paginateListAcmeAccounts } from "./pagination/ListAcmeAccountsPaginator";
import { paginateListAcmeDomainValidations } from "./pagination/ListAcmeDomainValidationsPaginator";
import { paginateListAcmeEndpoints } from "./pagination/ListAcmeEndpointsPaginator";
import { paginateListAcmeExternalAccountBindings } from "./pagination/ListAcmeExternalAccountBindingsPaginator";
import { paginateListCertificateDomainValidations } from "./pagination/ListCertificateDomainValidationsPaginator";
import { paginateListCertificates } from "./pagination/ListCertificatesPaginator";
import { paginateListInventoryFindings } from "./pagination/ListInventoryFindingsPaginator";
import { paginateListInventoryRelatedResources } from "./pagination/ListInventoryRelatedResourcesPaginator";
import { paginateListInventoryUsages } from "./pagination/ListInventoryUsagesPaginator";
import { paginateSearchCertificates } from "./pagination/SearchCertificatesPaginator";
import { paginateSearchInventory } from "./pagination/SearchInventoryPaginator";
import { waitUntilAcmeDomainValidationDeleted } from "./waiters/waitForAcmeDomainValidationDeleted";
import { waitUntilAcmeDomainValidationValidated } from "./waiters/waitForAcmeDomainValidationValidated";
import { waitUntilAcmeEndpointActive } from "./waiters/waitForAcmeEndpointActive";
import { waitUntilAcmeEndpointDeleted } from "./waiters/waitForAcmeEndpointDeleted";
import { waitUntilCertificateValidated } from "./waiters/waitForCertificateValidated";

const commands = {
  AddTagsToCertificateCommand,
  CreateAcmeDomainValidationCommand,
  CreateAcmeEndpointCommand,
  CreateAcmeExternalAccountBindingCommand,
  DeleteAcmeDomainValidationCommand,
  DeleteAcmeEndpointCommand,
  DeleteAcmeExternalAccountBindingCommand,
  DeleteCertificateCommand,
  DeleteMemberCertificateCommand,
  DeleteMemberCertificateAuthorityCommand,
  DescribeAcmeAccountCommand,
  DescribeAcmeDomainValidationCommand,
  DescribeAcmeEndpointCommand,
  DescribeAcmeExternalAccountBindingCommand,
  DescribeCertificateCommand,
  ExportCertificateCommand,
  GetAccountConfigurationCommand,
  GetAcmeExternalAccountBindingCredentialsCommand,
  GetCertificateCommand,
  GetInventoryConfigurationCommand,
  GetInventoryInsightsCommand,
  ImportCertificateCommand,
  ListAcmeAccountsCommand,
  ListAcmeDomainValidationsCommand,
  ListAcmeEndpointsCommand,
  ListAcmeExternalAccountBindingsCommand,
  ListCertificateDomainValidationsCommand,
  ListCertificatesCommand,
  ListInventoryFindingsCommand,
  ListInventoryRelatedResourcesCommand,
  ListInventoryUsagesCommand,
  ListTagsForCertificateCommand,
  ListTagsForResourceCommand,
  PutAccountConfigurationCommand,
  PutInventoryConfigurationCommand,
  RemoveTagsFromCertificateCommand,
  RenewCertificateCommand,
  RenewMemberCertificateCommand,
  RequestCertificateCommand,
  ResendValidationEmailCommand,
  RestoreMemberCertificateAuthorityCommand,
  RevokeAcmeAccountCommand,
  RevokeAcmeExternalAccountBindingCommand,
  RevokeCertificateCommand,
  RevokeMemberCertificateCommand,
  RevokeMemberIssuedCertificateCommand,
  SearchCertificatesCommand,
  SearchInventoryCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAcmeDomainValidationCommand,
  UpdateAcmeEndpointCommand,
  UpdateCertificateOptionsCommand,
  UpdateMemberCertificateAuthorityCommand,
  UpdateMemberCertificateOptionsCommand,
};
const paginators = {
  paginateListAcmeAccounts,
  paginateListAcmeDomainValidations,
  paginateListAcmeEndpoints,
  paginateListAcmeExternalAccountBindings,
  paginateListCertificateDomainValidations,
  paginateListCertificates,
  paginateListInventoryFindings,
  paginateListInventoryRelatedResources,
  paginateListInventoryUsages,
  paginateSearchCertificates,
  paginateSearchInventory,
};
const waiters = {
  waitUntilAcmeDomainValidationValidated,
  waitUntilAcmeDomainValidationDeleted,
  waitUntilAcmeEndpointActive,
  waitUntilAcmeEndpointDeleted,
  waitUntilCertificateValidated,
};

/**
 * @public
 */
export interface ACMRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ACM {
  /**
   * @see {@link AddTagsToCertificateCommand}
   */
  addTagsToCertificate(
    args: AddTagsToCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<AddTagsToCertificateCommandOutput>;
  addTagsToCertificate(
    args: AddTagsToCertificateCommandInput,
    cb: (err: any, data?: AddTagsToCertificateCommandOutput) => void
  ): void;
  addTagsToCertificate(
    args: AddTagsToCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: AddTagsToCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAcmeDomainValidationCommand}
   */
  createAcmeDomainValidation(
    args: CreateAcmeDomainValidationCommandInput,
    options?: ACMRequestOptions
  ): Promise<CreateAcmeDomainValidationCommandOutput>;
  createAcmeDomainValidation(
    args: CreateAcmeDomainValidationCommandInput,
    cb: (err: any, data?: CreateAcmeDomainValidationCommandOutput) => void
  ): void;
  createAcmeDomainValidation(
    args: CreateAcmeDomainValidationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: CreateAcmeDomainValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAcmeEndpointCommand}
   */
  createAcmeEndpoint(
    args: CreateAcmeEndpointCommandInput,
    options?: ACMRequestOptions
  ): Promise<CreateAcmeEndpointCommandOutput>;
  createAcmeEndpoint(
    args: CreateAcmeEndpointCommandInput,
    cb: (err: any, data?: CreateAcmeEndpointCommandOutput) => void
  ): void;
  createAcmeEndpoint(
    args: CreateAcmeEndpointCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: CreateAcmeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAcmeExternalAccountBindingCommand}
   */
  createAcmeExternalAccountBinding(
    args: CreateAcmeExternalAccountBindingCommandInput,
    options?: ACMRequestOptions
  ): Promise<CreateAcmeExternalAccountBindingCommandOutput>;
  createAcmeExternalAccountBinding(
    args: CreateAcmeExternalAccountBindingCommandInput,
    cb: (err: any, data?: CreateAcmeExternalAccountBindingCommandOutput) => void
  ): void;
  createAcmeExternalAccountBinding(
    args: CreateAcmeExternalAccountBindingCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: CreateAcmeExternalAccountBindingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAcmeDomainValidationCommand}
   */
  deleteAcmeDomainValidation(
    args: DeleteAcmeDomainValidationCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteAcmeDomainValidationCommandOutput>;
  deleteAcmeDomainValidation(
    args: DeleteAcmeDomainValidationCommandInput,
    cb: (err: any, data?: DeleteAcmeDomainValidationCommandOutput) => void
  ): void;
  deleteAcmeDomainValidation(
    args: DeleteAcmeDomainValidationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteAcmeDomainValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAcmeEndpointCommand}
   */
  deleteAcmeEndpoint(
    args: DeleteAcmeEndpointCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteAcmeEndpointCommandOutput>;
  deleteAcmeEndpoint(
    args: DeleteAcmeEndpointCommandInput,
    cb: (err: any, data?: DeleteAcmeEndpointCommandOutput) => void
  ): void;
  deleteAcmeEndpoint(
    args: DeleteAcmeEndpointCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteAcmeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAcmeExternalAccountBindingCommand}
   */
  deleteAcmeExternalAccountBinding(
    args: DeleteAcmeExternalAccountBindingCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteAcmeExternalAccountBindingCommandOutput>;
  deleteAcmeExternalAccountBinding(
    args: DeleteAcmeExternalAccountBindingCommandInput,
    cb: (err: any, data?: DeleteAcmeExternalAccountBindingCommandOutput) => void
  ): void;
  deleteAcmeExternalAccountBinding(
    args: DeleteAcmeExternalAccountBindingCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteAcmeExternalAccountBindingCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateCommand}
   */
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteCertificateCommandOutput>;
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    cb: (err: any, data?: DeleteCertificateCommandOutput) => void
  ): void;
  deleteCertificate(
    args: DeleteCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMemberCertificateCommand}
   */
  deleteMemberCertificate(
    args: DeleteMemberCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteMemberCertificateCommandOutput>;
  deleteMemberCertificate(
    args: DeleteMemberCertificateCommandInput,
    cb: (err: any, data?: DeleteMemberCertificateCommandOutput) => void
  ): void;
  deleteMemberCertificate(
    args: DeleteMemberCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteMemberCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMemberCertificateAuthorityCommand}
   */
  deleteMemberCertificateAuthority(
    args: DeleteMemberCertificateAuthorityCommandInput,
    options?: ACMRequestOptions
  ): Promise<DeleteMemberCertificateAuthorityCommandOutput>;
  deleteMemberCertificateAuthority(
    args: DeleteMemberCertificateAuthorityCommandInput,
    cb: (err: any, data?: DeleteMemberCertificateAuthorityCommandOutput) => void
  ): void;
  deleteMemberCertificateAuthority(
    args: DeleteMemberCertificateAuthorityCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DeleteMemberCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcmeAccountCommand}
   */
  describeAcmeAccount(
    args: DescribeAcmeAccountCommandInput,
    options?: ACMRequestOptions
  ): Promise<DescribeAcmeAccountCommandOutput>;
  describeAcmeAccount(
    args: DescribeAcmeAccountCommandInput,
    cb: (err: any, data?: DescribeAcmeAccountCommandOutput) => void
  ): void;
  describeAcmeAccount(
    args: DescribeAcmeAccountCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DescribeAcmeAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcmeDomainValidationCommand}
   */
  describeAcmeDomainValidation(
    args: DescribeAcmeDomainValidationCommandInput,
    options?: ACMRequestOptions
  ): Promise<DescribeAcmeDomainValidationCommandOutput>;
  describeAcmeDomainValidation(
    args: DescribeAcmeDomainValidationCommandInput,
    cb: (err: any, data?: DescribeAcmeDomainValidationCommandOutput) => void
  ): void;
  describeAcmeDomainValidation(
    args: DescribeAcmeDomainValidationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DescribeAcmeDomainValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcmeEndpointCommand}
   */
  describeAcmeEndpoint(
    args: DescribeAcmeEndpointCommandInput,
    options?: ACMRequestOptions
  ): Promise<DescribeAcmeEndpointCommandOutput>;
  describeAcmeEndpoint(
    args: DescribeAcmeEndpointCommandInput,
    cb: (err: any, data?: DescribeAcmeEndpointCommandOutput) => void
  ): void;
  describeAcmeEndpoint(
    args: DescribeAcmeEndpointCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DescribeAcmeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcmeExternalAccountBindingCommand}
   */
  describeAcmeExternalAccountBinding(
    args: DescribeAcmeExternalAccountBindingCommandInput,
    options?: ACMRequestOptions
  ): Promise<DescribeAcmeExternalAccountBindingCommandOutput>;
  describeAcmeExternalAccountBinding(
    args: DescribeAcmeExternalAccountBindingCommandInput,
    cb: (err: any, data?: DescribeAcmeExternalAccountBindingCommandOutput) => void
  ): void;
  describeAcmeExternalAccountBinding(
    args: DescribeAcmeExternalAccountBindingCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DescribeAcmeExternalAccountBindingCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateCommand}
   */
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<DescribeCertificateCommandOutput>;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;
  describeCertificate(
    args: DescribeCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: DescribeCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ExportCertificateCommand}
   */
  exportCertificate(
    args: ExportCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<ExportCertificateCommandOutput>;
  exportCertificate(
    args: ExportCertificateCommandInput,
    cb: (err: any, data?: ExportCertificateCommandOutput) => void
  ): void;
  exportCertificate(
    args: ExportCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ExportCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAccountConfigurationCommand}
   */
  getAccountConfiguration(): Promise<GetAccountConfigurationCommandOutput>;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    options?: ACMRequestOptions
  ): Promise<GetAccountConfigurationCommandOutput>;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    cb: (err: any, data?: GetAccountConfigurationCommandOutput) => void
  ): void;
  getAccountConfiguration(
    args: GetAccountConfigurationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: GetAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAcmeExternalAccountBindingCredentialsCommand}
   */
  getAcmeExternalAccountBindingCredentials(
    args: GetAcmeExternalAccountBindingCredentialsCommandInput,
    options?: ACMRequestOptions
  ): Promise<GetAcmeExternalAccountBindingCredentialsCommandOutput>;
  getAcmeExternalAccountBindingCredentials(
    args: GetAcmeExternalAccountBindingCredentialsCommandInput,
    cb: (err: any, data?: GetAcmeExternalAccountBindingCredentialsCommandOutput) => void
  ): void;
  getAcmeExternalAccountBindingCredentials(
    args: GetAcmeExternalAccountBindingCredentialsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: GetAcmeExternalAccountBindingCredentialsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCertificateCommand}
   */
  getCertificate(
    args: GetCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<GetCertificateCommandOutput>;
  getCertificate(
    args: GetCertificateCommandInput,
    cb: (err: any, data?: GetCertificateCommandOutput) => void
  ): void;
  getCertificate(
    args: GetCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: GetCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInventoryConfigurationCommand}
   */
  getInventoryConfiguration(): Promise<GetInventoryConfigurationCommandOutput>;
  getInventoryConfiguration(
    args: GetInventoryConfigurationCommandInput,
    options?: ACMRequestOptions
  ): Promise<GetInventoryConfigurationCommandOutput>;
  getInventoryConfiguration(
    args: GetInventoryConfigurationCommandInput,
    cb: (err: any, data?: GetInventoryConfigurationCommandOutput) => void
  ): void;
  getInventoryConfiguration(
    args: GetInventoryConfigurationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: GetInventoryConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInventoryInsightsCommand}
   */
  getInventoryInsights(
    args: GetInventoryInsightsCommandInput,
    options?: ACMRequestOptions
  ): Promise<GetInventoryInsightsCommandOutput>;
  getInventoryInsights(
    args: GetInventoryInsightsCommandInput,
    cb: (err: any, data?: GetInventoryInsightsCommandOutput) => void
  ): void;
  getInventoryInsights(
    args: GetInventoryInsightsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: GetInventoryInsightsCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportCertificateCommand}
   */
  importCertificate(
    args: ImportCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<ImportCertificateCommandOutput>;
  importCertificate(
    args: ImportCertificateCommandInput,
    cb: (err: any, data?: ImportCertificateCommandOutput) => void
  ): void;
  importCertificate(
    args: ImportCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ImportCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcmeAccountsCommand}
   */
  listAcmeAccounts(
    args: ListAcmeAccountsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListAcmeAccountsCommandOutput>;
  listAcmeAccounts(
    args: ListAcmeAccountsCommandInput,
    cb: (err: any, data?: ListAcmeAccountsCommandOutput) => void
  ): void;
  listAcmeAccounts(
    args: ListAcmeAccountsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListAcmeAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcmeDomainValidationsCommand}
   */
  listAcmeDomainValidations(
    args: ListAcmeDomainValidationsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListAcmeDomainValidationsCommandOutput>;
  listAcmeDomainValidations(
    args: ListAcmeDomainValidationsCommandInput,
    cb: (err: any, data?: ListAcmeDomainValidationsCommandOutput) => void
  ): void;
  listAcmeDomainValidations(
    args: ListAcmeDomainValidationsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListAcmeDomainValidationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcmeEndpointsCommand}
   */
  listAcmeEndpoints(): Promise<ListAcmeEndpointsCommandOutput>;
  listAcmeEndpoints(
    args: ListAcmeEndpointsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListAcmeEndpointsCommandOutput>;
  listAcmeEndpoints(
    args: ListAcmeEndpointsCommandInput,
    cb: (err: any, data?: ListAcmeEndpointsCommandOutput) => void
  ): void;
  listAcmeEndpoints(
    args: ListAcmeEndpointsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListAcmeEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcmeExternalAccountBindingsCommand}
   */
  listAcmeExternalAccountBindings(
    args: ListAcmeExternalAccountBindingsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListAcmeExternalAccountBindingsCommandOutput>;
  listAcmeExternalAccountBindings(
    args: ListAcmeExternalAccountBindingsCommandInput,
    cb: (err: any, data?: ListAcmeExternalAccountBindingsCommandOutput) => void
  ): void;
  listAcmeExternalAccountBindings(
    args: ListAcmeExternalAccountBindingsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListAcmeExternalAccountBindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateDomainValidationsCommand}
   */
  listCertificateDomainValidations(
    args: ListCertificateDomainValidationsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListCertificateDomainValidationsCommandOutput>;
  listCertificateDomainValidations(
    args: ListCertificateDomainValidationsCommandInput,
    cb: (err: any, data?: ListCertificateDomainValidationsCommandOutput) => void
  ): void;
  listCertificateDomainValidations(
    args: ListCertificateDomainValidationsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListCertificateDomainValidationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificatesCommand}
   */
  listCertificates(): Promise<ListCertificatesCommandOutput>;
  listCertificates(
    args: ListCertificatesCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListCertificatesCommandOutput>;
  listCertificates(
    args: ListCertificatesCommandInput,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;
  listCertificates(
    args: ListCertificatesCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInventoryFindingsCommand}
   */
  listInventoryFindings(
    args: ListInventoryFindingsCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListInventoryFindingsCommandOutput>;
  listInventoryFindings(
    args: ListInventoryFindingsCommandInput,
    cb: (err: any, data?: ListInventoryFindingsCommandOutput) => void
  ): void;
  listInventoryFindings(
    args: ListInventoryFindingsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListInventoryFindingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInventoryRelatedResourcesCommand}
   */
  listInventoryRelatedResources(
    args: ListInventoryRelatedResourcesCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListInventoryRelatedResourcesCommandOutput>;
  listInventoryRelatedResources(
    args: ListInventoryRelatedResourcesCommandInput,
    cb: (err: any, data?: ListInventoryRelatedResourcesCommandOutput) => void
  ): void;
  listInventoryRelatedResources(
    args: ListInventoryRelatedResourcesCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListInventoryRelatedResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListInventoryUsagesCommand}
   */
  listInventoryUsages(
    args: ListInventoryUsagesCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListInventoryUsagesCommandOutput>;
  listInventoryUsages(
    args: ListInventoryUsagesCommandInput,
    cb: (err: any, data?: ListInventoryUsagesCommandOutput) => void
  ): void;
  listInventoryUsages(
    args: ListInventoryUsagesCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListInventoryUsagesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForCertificateCommand}
   */
  listTagsForCertificate(
    args: ListTagsForCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListTagsForCertificateCommandOutput>;
  listTagsForCertificate(
    args: ListTagsForCertificateCommandInput,
    cb: (err: any, data?: ListTagsForCertificateCommandOutput) => void
  ): void;
  listTagsForCertificate(
    args: ListTagsForCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListTagsForCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: ACMRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link PutAccountConfigurationCommand}
   */
  putAccountConfiguration(
    args: PutAccountConfigurationCommandInput,
    options?: ACMRequestOptions
  ): Promise<PutAccountConfigurationCommandOutput>;
  putAccountConfiguration(
    args: PutAccountConfigurationCommandInput,
    cb: (err: any, data?: PutAccountConfigurationCommandOutput) => void
  ): void;
  putAccountConfiguration(
    args: PutAccountConfigurationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: PutAccountConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link PutInventoryConfigurationCommand}
   */
  putInventoryConfiguration(
    args: PutInventoryConfigurationCommandInput,
    options?: ACMRequestOptions
  ): Promise<PutInventoryConfigurationCommandOutput>;
  putInventoryConfiguration(
    args: PutInventoryConfigurationCommandInput,
    cb: (err: any, data?: PutInventoryConfigurationCommandOutput) => void
  ): void;
  putInventoryConfiguration(
    args: PutInventoryConfigurationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: PutInventoryConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveTagsFromCertificateCommand}
   */
  removeTagsFromCertificate(
    args: RemoveTagsFromCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RemoveTagsFromCertificateCommandOutput>;
  removeTagsFromCertificate(
    args: RemoveTagsFromCertificateCommandInput,
    cb: (err: any, data?: RemoveTagsFromCertificateCommandOutput) => void
  ): void;
  removeTagsFromCertificate(
    args: RemoveTagsFromCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RemoveTagsFromCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RenewCertificateCommand}
   */
  renewCertificate(
    args: RenewCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RenewCertificateCommandOutput>;
  renewCertificate(
    args: RenewCertificateCommandInput,
    cb: (err: any, data?: RenewCertificateCommandOutput) => void
  ): void;
  renewCertificate(
    args: RenewCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RenewCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RenewMemberCertificateCommand}
   */
  renewMemberCertificate(
    args: RenewMemberCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RenewMemberCertificateCommandOutput>;
  renewMemberCertificate(
    args: RenewMemberCertificateCommandInput,
    cb: (err: any, data?: RenewMemberCertificateCommandOutput) => void
  ): void;
  renewMemberCertificate(
    args: RenewMemberCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RenewMemberCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RequestCertificateCommand}
   */
  requestCertificate(
    args: RequestCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RequestCertificateCommandOutput>;
  requestCertificate(
    args: RequestCertificateCommandInput,
    cb: (err: any, data?: RequestCertificateCommandOutput) => void
  ): void;
  requestCertificate(
    args: RequestCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RequestCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ResendValidationEmailCommand}
   */
  resendValidationEmail(
    args: ResendValidationEmailCommandInput,
    options?: ACMRequestOptions
  ): Promise<ResendValidationEmailCommandOutput>;
  resendValidationEmail(
    args: ResendValidationEmailCommandInput,
    cb: (err: any, data?: ResendValidationEmailCommandOutput) => void
  ): void;
  resendValidationEmail(
    args: ResendValidationEmailCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: ResendValidationEmailCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreMemberCertificateAuthorityCommand}
   */
  restoreMemberCertificateAuthority(
    args: RestoreMemberCertificateAuthorityCommandInput,
    options?: ACMRequestOptions
  ): Promise<RestoreMemberCertificateAuthorityCommandOutput>;
  restoreMemberCertificateAuthority(
    args: RestoreMemberCertificateAuthorityCommandInput,
    cb: (err: any, data?: RestoreMemberCertificateAuthorityCommandOutput) => void
  ): void;
  restoreMemberCertificateAuthority(
    args: RestoreMemberCertificateAuthorityCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RestoreMemberCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeAcmeAccountCommand}
   */
  revokeAcmeAccount(
    args: RevokeAcmeAccountCommandInput,
    options?: ACMRequestOptions
  ): Promise<RevokeAcmeAccountCommandOutput>;
  revokeAcmeAccount(
    args: RevokeAcmeAccountCommandInput,
    cb: (err: any, data?: RevokeAcmeAccountCommandOutput) => void
  ): void;
  revokeAcmeAccount(
    args: RevokeAcmeAccountCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RevokeAcmeAccountCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeAcmeExternalAccountBindingCommand}
   */
  revokeAcmeExternalAccountBinding(
    args: RevokeAcmeExternalAccountBindingCommandInput,
    options?: ACMRequestOptions
  ): Promise<RevokeAcmeExternalAccountBindingCommandOutput>;
  revokeAcmeExternalAccountBinding(
    args: RevokeAcmeExternalAccountBindingCommandInput,
    cb: (err: any, data?: RevokeAcmeExternalAccountBindingCommandOutput) => void
  ): void;
  revokeAcmeExternalAccountBinding(
    args: RevokeAcmeExternalAccountBindingCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RevokeAcmeExternalAccountBindingCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeCertificateCommand}
   */
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RevokeCertificateCommandOutput>;
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    cb: (err: any, data?: RevokeCertificateCommandOutput) => void
  ): void;
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RevokeCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeMemberCertificateCommand}
   */
  revokeMemberCertificate(
    args: RevokeMemberCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RevokeMemberCertificateCommandOutput>;
  revokeMemberCertificate(
    args: RevokeMemberCertificateCommandInput,
    cb: (err: any, data?: RevokeMemberCertificateCommandOutput) => void
  ): void;
  revokeMemberCertificate(
    args: RevokeMemberCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RevokeMemberCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeMemberIssuedCertificateCommand}
   */
  revokeMemberIssuedCertificate(
    args: RevokeMemberIssuedCertificateCommandInput,
    options?: ACMRequestOptions
  ): Promise<RevokeMemberIssuedCertificateCommandOutput>;
  revokeMemberIssuedCertificate(
    args: RevokeMemberIssuedCertificateCommandInput,
    cb: (err: any, data?: RevokeMemberIssuedCertificateCommandOutput) => void
  ): void;
  revokeMemberIssuedCertificate(
    args: RevokeMemberIssuedCertificateCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: RevokeMemberIssuedCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchCertificatesCommand}
   */
  searchCertificates(): Promise<SearchCertificatesCommandOutput>;
  searchCertificates(
    args: SearchCertificatesCommandInput,
    options?: ACMRequestOptions
  ): Promise<SearchCertificatesCommandOutput>;
  searchCertificates(
    args: SearchCertificatesCommandInput,
    cb: (err: any, data?: SearchCertificatesCommandOutput) => void
  ): void;
  searchCertificates(
    args: SearchCertificatesCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: SearchCertificatesCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchInventoryCommand}
   */
  searchInventory(): Promise<SearchInventoryCommandOutput>;
  searchInventory(
    args: SearchInventoryCommandInput,
    options?: ACMRequestOptions
  ): Promise<SearchInventoryCommandOutput>;
  searchInventory(
    args: SearchInventoryCommandInput,
    cb: (err: any, data?: SearchInventoryCommandOutput) => void
  ): void;
  searchInventory(
    args: SearchInventoryCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: SearchInventoryCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: ACMRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: ACMRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAcmeDomainValidationCommand}
   */
  updateAcmeDomainValidation(
    args: UpdateAcmeDomainValidationCommandInput,
    options?: ACMRequestOptions
  ): Promise<UpdateAcmeDomainValidationCommandOutput>;
  updateAcmeDomainValidation(
    args: UpdateAcmeDomainValidationCommandInput,
    cb: (err: any, data?: UpdateAcmeDomainValidationCommandOutput) => void
  ): void;
  updateAcmeDomainValidation(
    args: UpdateAcmeDomainValidationCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UpdateAcmeDomainValidationCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAcmeEndpointCommand}
   */
  updateAcmeEndpoint(
    args: UpdateAcmeEndpointCommandInput,
    options?: ACMRequestOptions
  ): Promise<UpdateAcmeEndpointCommandOutput>;
  updateAcmeEndpoint(
    args: UpdateAcmeEndpointCommandInput,
    cb: (err: any, data?: UpdateAcmeEndpointCommandOutput) => void
  ): void;
  updateAcmeEndpoint(
    args: UpdateAcmeEndpointCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UpdateAcmeEndpointCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCertificateOptionsCommand}
   */
  updateCertificateOptions(
    args: UpdateCertificateOptionsCommandInput,
    options?: ACMRequestOptions
  ): Promise<UpdateCertificateOptionsCommandOutput>;
  updateCertificateOptions(
    args: UpdateCertificateOptionsCommandInput,
    cb: (err: any, data?: UpdateCertificateOptionsCommandOutput) => void
  ): void;
  updateCertificateOptions(
    args: UpdateCertificateOptionsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UpdateCertificateOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMemberCertificateAuthorityCommand}
   */
  updateMemberCertificateAuthority(
    args: UpdateMemberCertificateAuthorityCommandInput,
    options?: ACMRequestOptions
  ): Promise<UpdateMemberCertificateAuthorityCommandOutput>;
  updateMemberCertificateAuthority(
    args: UpdateMemberCertificateAuthorityCommandInput,
    cb: (err: any, data?: UpdateMemberCertificateAuthorityCommandOutput) => void
  ): void;
  updateMemberCertificateAuthority(
    args: UpdateMemberCertificateAuthorityCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UpdateMemberCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMemberCertificateOptionsCommand}
   */
  updateMemberCertificateOptions(
    args: UpdateMemberCertificateOptionsCommandInput,
    options?: ACMRequestOptions
  ): Promise<UpdateMemberCertificateOptionsCommandOutput>;
  updateMemberCertificateOptions(
    args: UpdateMemberCertificateOptionsCommandInput,
    cb: (err: any, data?: UpdateMemberCertificateOptionsCommandOutput) => void
  ): void;
  updateMemberCertificateOptions(
    args: UpdateMemberCertificateOptionsCommandInput,
    options: ACMRequestOptions,
    cb: (err: any, data?: UpdateMemberCertificateOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcmeAccountsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAcmeAccountsCommandOutput}.
   */
  paginateListAcmeAccounts(
    args: ListAcmeAccountsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAcmeAccountsCommandOutput, NonNullable<ListAcmeAccountsCommandOutput["AcmeAccounts"]>[number]>;

  /**
   * @see {@link ListAcmeDomainValidationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAcmeDomainValidationsCommandOutput}.
   */
  paginateListAcmeDomainValidations(
    args: ListAcmeDomainValidationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAcmeDomainValidationsCommandOutput, NonNullable<ListAcmeDomainValidationsCommandOutput["AcmeDomainValidations"]>[number]>;

  /**
   * @see {@link ListAcmeEndpointsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAcmeEndpointsCommandOutput}.
   */
  paginateListAcmeEndpoints(
    args?: ListAcmeEndpointsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAcmeEndpointsCommandOutput, NonNullable<ListAcmeEndpointsCommandOutput["AcmeEndpoints"]>[number]>;

  /**
   * @see {@link ListAcmeExternalAccountBindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAcmeExternalAccountBindingsCommandOutput}.
   */
  paginateListAcmeExternalAccountBindings(
    args: ListAcmeExternalAccountBindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAcmeExternalAccountBindingsCommandOutput, NonNullable<ListAcmeExternalAccountBindingsCommandOutput["ExternalAccountBindings"]>[number]>;

  /**
   * @see {@link ListCertificateDomainValidationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateDomainValidationsCommandOutput}.
   */
  paginateListCertificateDomainValidations(
    args: ListCertificateDomainValidationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateDomainValidationsCommandOutput, NonNullable<ListCertificateDomainValidationsCommandOutput["DomainValidationSummaryList"]>[number]>;

  /**
   * @see {@link ListCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificatesCommandOutput}.
   */
  paginateListCertificates(
    args?: ListCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["CertificateSummaryList"]>[number]>;

  /**
   * @see {@link ListInventoryFindingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInventoryFindingsCommandOutput}.
   */
  paginateListInventoryFindings(
    args: ListInventoryFindingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInventoryFindingsCommandOutput, NonNullable<ListInventoryFindingsCommandOutput["Findings"]>[number]>;

  /**
   * @see {@link ListInventoryRelatedResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInventoryRelatedResourcesCommandOutput}.
   */
  paginateListInventoryRelatedResources(
    args: ListInventoryRelatedResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInventoryRelatedResourcesCommandOutput, NonNullable<ListInventoryRelatedResourcesCommandOutput["RelatedResources"]>[number]>;

  /**
   * @see {@link ListInventoryUsagesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListInventoryUsagesCommandOutput}.
   */
  paginateListInventoryUsages(
    args: ListInventoryUsagesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListInventoryUsagesCommandOutput, NonNullable<ListInventoryUsagesCommandOutput["Usages"]>[number]>;

  /**
   * @see {@link SearchCertificatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchCertificatesCommandOutput}.
   */
  paginateSearchCertificates(
    args?: SearchCertificatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchCertificatesCommandOutput, NonNullable<SearchCertificatesCommandOutput["Results"]>[number]>;

  /**
   * @see {@link SearchInventoryCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchInventoryCommandOutput}.
   */
  paginateSearchInventory(
    args?: SearchInventoryCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchInventoryCommandOutput, NonNullable<SearchInventoryCommandOutput["Certificates"]>[number]>;

  /**
   * @see {@link DescribeAcmeDomainValidationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAcmeDomainValidationValidated(
    args: DescribeAcmeDomainValidationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACM>, "client">
  ): Promise<WaiterResult<DescribeAcmeDomainValidationCommandOutput>>;

  /**
   * @see {@link DescribeAcmeDomainValidationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAcmeDomainValidationDeleted(
    args: DescribeAcmeDomainValidationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACM>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeAcmeEndpointCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAcmeEndpointActive(
    args: DescribeAcmeEndpointCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACM>, "client">
  ): Promise<WaiterResult<DescribeAcmeEndpointCommandOutput>>;

  /**
   * @see {@link DescribeAcmeEndpointCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAcmeEndpointDeleted(
    args: DescribeAcmeEndpointCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACM>, "client">
  ): Promise<WaiterResult<ResourceNotFoundException>>;

  /**
   * @see {@link DescribeCertificateCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateValidated(
    args: DescribeCertificateCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACM>, "client">
  ): Promise<WaiterResult<DescribeCertificateCommandOutput>>;
}

/**
 * Certificate Manager
 *
 * You can use Certificate Manager (ACM) to manage SSL/TLS certificates for your Amazon Web Services-based websites and applications. For
 * more information about using ACM, see the [Certificate Manager User Guide](https://docs.aws.amazon.com/acm/latest/userguide/).
 *
 * @public
 */
export class ACM extends ACMClient implements ACM {}
createAggregatedClient(commands, ACM, { paginators, waiters });
