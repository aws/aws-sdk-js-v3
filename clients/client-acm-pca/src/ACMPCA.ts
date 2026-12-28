// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import { ACMPCAClient } from "./ACMPCAClient";
import {
  type BatchCreateCertificateAuthorityReplicaCommandInput,
  type BatchCreateCertificateAuthorityReplicaCommandOutput,
  BatchCreateCertificateAuthorityReplicaCommand,
} from "./commands/BatchCreateCertificateAuthorityReplicaCommand";
import {
  type CreateCertificateAuthorityAssociationCommandInput,
  type CreateCertificateAuthorityAssociationCommandOutput,
  CreateCertificateAuthorityAssociationCommand,
} from "./commands/CreateCertificateAuthorityAssociationCommand";
import {
  type CreateCertificateAuthorityAuditReportCommandInput,
  type CreateCertificateAuthorityAuditReportCommandOutput,
  CreateCertificateAuthorityAuditReportCommand,
} from "./commands/CreateCertificateAuthorityAuditReportCommand";
import {
  type CreateCertificateAuthorityCommandInput,
  type CreateCertificateAuthorityCommandOutput,
  CreateCertificateAuthorityCommand,
} from "./commands/CreateCertificateAuthorityCommand";
import {
  type CreateCertificateAuthorityReplicaCommandInput,
  type CreateCertificateAuthorityReplicaCommandOutput,
  CreateCertificateAuthorityReplicaCommand,
} from "./commands/CreateCertificateAuthorityReplicaCommand";
import {
  type CreatePermissionCommandInput,
  type CreatePermissionCommandOutput,
  CreatePermissionCommand,
} from "./commands/CreatePermissionCommand";
import {
  type DeleteCertificateAuthorityAssociationCommandInput,
  type DeleteCertificateAuthorityAssociationCommandOutput,
  DeleteCertificateAuthorityAssociationCommand,
} from "./commands/DeleteCertificateAuthorityAssociationCommand";
import {
  type DeleteCertificateAuthorityCommandInput,
  type DeleteCertificateAuthorityCommandOutput,
  DeleteCertificateAuthorityCommand,
} from "./commands/DeleteCertificateAuthorityCommand";
import {
  type DeletePermissionCommandInput,
  type DeletePermissionCommandOutput,
  DeletePermissionCommand,
} from "./commands/DeletePermissionCommand";
import {
  type DeletePolicyCommandInput,
  type DeletePolicyCommandOutput,
  DeletePolicyCommand,
} from "./commands/DeletePolicyCommand";
import {
  type DescribeCertificateAuthorityAuditReportCommandInput,
  type DescribeCertificateAuthorityAuditReportCommandOutput,
  DescribeCertificateAuthorityAuditReportCommand,
} from "./commands/DescribeCertificateAuthorityAuditReportCommand";
import {
  type DescribeCertificateAuthorityCommandInput,
  type DescribeCertificateAuthorityCommandOutput,
  DescribeCertificateAuthorityCommand,
} from "./commands/DescribeCertificateAuthorityCommand";
import {
  type GetCertificateAuthorityCertificateCommandInput,
  type GetCertificateAuthorityCertificateCommandOutput,
  GetCertificateAuthorityCertificateCommand,
} from "./commands/GetCertificateAuthorityCertificateCommand";
import {
  type GetCertificateAuthorityCsrCommandInput,
  type GetCertificateAuthorityCsrCommandOutput,
  GetCertificateAuthorityCsrCommand,
} from "./commands/GetCertificateAuthorityCsrCommand";
import {
  type GetCertificateCommandInput,
  type GetCertificateCommandOutput,
  GetCertificateCommand,
} from "./commands/GetCertificateCommand";
import { type GetPolicyCommandInput, type GetPolicyCommandOutput, GetPolicyCommand } from "./commands/GetPolicyCommand";
import {
  type ImportCertificateAuthorityCertificateCommandInput,
  type ImportCertificateAuthorityCertificateCommandOutput,
  ImportCertificateAuthorityCertificateCommand,
} from "./commands/ImportCertificateAuthorityCertificateCommand";
import {
  type IssueCertificateCommandInput,
  type IssueCertificateCommandOutput,
  IssueCertificateCommand,
} from "./commands/IssueCertificateCommand";
import {
  type ListCertificateAuthoritiesCommandInput,
  type ListCertificateAuthoritiesCommandOutput,
  ListCertificateAuthoritiesCommand,
} from "./commands/ListCertificateAuthoritiesCommand";
import {
  type ListCertificateAuthorityAssociationsCommandInput,
  type ListCertificateAuthorityAssociationsCommandOutput,
  ListCertificateAuthorityAssociationsCommand,
} from "./commands/ListCertificateAuthorityAssociationsCommand";
import {
  type ListCertificateAuthorityReplicasCommandInput,
  type ListCertificateAuthorityReplicasCommandOutput,
  ListCertificateAuthorityReplicasCommand,
} from "./commands/ListCertificateAuthorityReplicasCommand";
import {
  type ListPermissionsCommandInput,
  type ListPermissionsCommandOutput,
  ListPermissionsCommand,
} from "./commands/ListPermissionsCommand";
import { type ListTagsCommandInput, type ListTagsCommandOutput, ListTagsCommand } from "./commands/ListTagsCommand";
import { type PutPolicyCommandInput, type PutPolicyCommandOutput, PutPolicyCommand } from "./commands/PutPolicyCommand";
import {
  type RestoreCertificateAuthorityCommandInput,
  type RestoreCertificateAuthorityCommandOutput,
  RestoreCertificateAuthorityCommand,
} from "./commands/RestoreCertificateAuthorityCommand";
import {
  type RevokeCertificateCommandInput,
  type RevokeCertificateCommandOutput,
  RevokeCertificateCommand,
} from "./commands/RevokeCertificateCommand";
import {
  type TagCertificateAuthorityCommandInput,
  type TagCertificateAuthorityCommandOutput,
  TagCertificateAuthorityCommand,
} from "./commands/TagCertificateAuthorityCommand";
import {
  type UntagCertificateAuthorityCommandInput,
  type UntagCertificateAuthorityCommandOutput,
  UntagCertificateAuthorityCommand,
} from "./commands/UntagCertificateAuthorityCommand";
import {
  type UpdateCertificateAuthorityCommandInput,
  type UpdateCertificateAuthorityCommandOutput,
  UpdateCertificateAuthorityCommand,
} from "./commands/UpdateCertificateAuthorityCommand";
import type { ACMPCAServiceException } from "./models/ACMPCAServiceException";
import { paginateListCertificateAuthorities } from "./pagination/ListCertificateAuthoritiesPaginator";
import {
  paginateListCertificateAuthorityAssociations,
} from "./pagination/ListCertificateAuthorityAssociationsPaginator";
import { paginateListCertificateAuthorityReplicas } from "./pagination/ListCertificateAuthorityReplicasPaginator";
import { paginateListPermissions } from "./pagination/ListPermissionsPaginator";
import { paginateListTags } from "./pagination/ListTagsPaginator";
import { waitUntilAuditReportCreated } from "./waiters/waitForAuditReportCreated";
import { waitUntilCertificateAuthorityCSRCreated } from "./waiters/waitForCertificateAuthorityCSRCreated";
import { waitUntilCertificateIssued } from "./waiters/waitForCertificateIssued";

const commands = {
  BatchCreateCertificateAuthorityReplicaCommand,
  CreateCertificateAuthorityCommand,
  CreateCertificateAuthorityAssociationCommand,
  CreateCertificateAuthorityAuditReportCommand,
  CreateCertificateAuthorityReplicaCommand,
  CreatePermissionCommand,
  DeleteCertificateAuthorityCommand,
  DeleteCertificateAuthorityAssociationCommand,
  DeletePermissionCommand,
  DeletePolicyCommand,
  DescribeCertificateAuthorityCommand,
  DescribeCertificateAuthorityAuditReportCommand,
  GetCertificateCommand,
  GetCertificateAuthorityCertificateCommand,
  GetCertificateAuthorityCsrCommand,
  GetPolicyCommand,
  ImportCertificateAuthorityCertificateCommand,
  IssueCertificateCommand,
  ListCertificateAuthoritiesCommand,
  ListCertificateAuthorityAssociationsCommand,
  ListCertificateAuthorityReplicasCommand,
  ListPermissionsCommand,
  ListTagsCommand,
  PutPolicyCommand,
  RestoreCertificateAuthorityCommand,
  RevokeCertificateCommand,
  TagCertificateAuthorityCommand,
  UntagCertificateAuthorityCommand,
  UpdateCertificateAuthorityCommand,
};
const paginators = {
  paginateListCertificateAuthorities,
  paginateListCertificateAuthorityAssociations,
  paginateListCertificateAuthorityReplicas,
  paginateListPermissions,
  paginateListTags,
};
const waiters = {
  waitUntilAuditReportCreated,
  waitUntilCertificateIssued,
  waitUntilCertificateAuthorityCSRCreated,
};

/**
 * @public
 */
export interface ACMPCARequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface ACMPCA {
  /**
   * @see {@link BatchCreateCertificateAuthorityReplicaCommand}
   */
  batchCreateCertificateAuthorityReplica(
    args: BatchCreateCertificateAuthorityReplicaCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<BatchCreateCertificateAuthorityReplicaCommandOutput>;
  batchCreateCertificateAuthorityReplica(
    args: BatchCreateCertificateAuthorityReplicaCommandInput,
    cb: (err: any, data?: BatchCreateCertificateAuthorityReplicaCommandOutput) => void
  ): void;
  batchCreateCertificateAuthorityReplica(
    args: BatchCreateCertificateAuthorityReplicaCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: BatchCreateCertificateAuthorityReplicaCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateAuthorityCommand}
   */
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<CreateCertificateAuthorityCommandOutput>;
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    cb: (err: any, data?: CreateCertificateAuthorityCommandOutput) => void
  ): void;
  createCertificateAuthority(
    args: CreateCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: CreateCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateAuthorityAssociationCommand}
   */
  createCertificateAuthorityAssociation(
    args: CreateCertificateAuthorityAssociationCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<CreateCertificateAuthorityAssociationCommandOutput>;
  createCertificateAuthorityAssociation(
    args: CreateCertificateAuthorityAssociationCommandInput,
    cb: (err: any, data?: CreateCertificateAuthorityAssociationCommandOutput) => void
  ): void;
  createCertificateAuthorityAssociation(
    args: CreateCertificateAuthorityAssociationCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: CreateCertificateAuthorityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateAuthorityAuditReportCommand}
   */
  createCertificateAuthorityAuditReport(
    args: CreateCertificateAuthorityAuditReportCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<CreateCertificateAuthorityAuditReportCommandOutput>;
  createCertificateAuthorityAuditReport(
    args: CreateCertificateAuthorityAuditReportCommandInput,
    cb: (err: any, data?: CreateCertificateAuthorityAuditReportCommandOutput) => void
  ): void;
  createCertificateAuthorityAuditReport(
    args: CreateCertificateAuthorityAuditReportCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: CreateCertificateAuthorityAuditReportCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCertificateAuthorityReplicaCommand}
   */
  createCertificateAuthorityReplica(
    args: CreateCertificateAuthorityReplicaCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<CreateCertificateAuthorityReplicaCommandOutput>;
  createCertificateAuthorityReplica(
    args: CreateCertificateAuthorityReplicaCommandInput,
    cb: (err: any, data?: CreateCertificateAuthorityReplicaCommandOutput) => void
  ): void;
  createCertificateAuthorityReplica(
    args: CreateCertificateAuthorityReplicaCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: CreateCertificateAuthorityReplicaCommandOutput) => void
  ): void;

  /**
   * @see {@link CreatePermissionCommand}
   */
  createPermission(
    args: CreatePermissionCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<CreatePermissionCommandOutput>;
  createPermission(
    args: CreatePermissionCommandInput,
    cb: (err: any, data?: CreatePermissionCommandOutput) => void
  ): void;
  createPermission(
    args: CreatePermissionCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: CreatePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateAuthorityCommand}
   */
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DeleteCertificateAuthorityCommandOutput>;
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    cb: (err: any, data?: DeleteCertificateAuthorityCommandOutput) => void
  ): void;
  deleteCertificateAuthority(
    args: DeleteCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DeleteCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCertificateAuthorityAssociationCommand}
   */
  deleteCertificateAuthorityAssociation(
    args: DeleteCertificateAuthorityAssociationCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DeleteCertificateAuthorityAssociationCommandOutput>;
  deleteCertificateAuthorityAssociation(
    args: DeleteCertificateAuthorityAssociationCommandInput,
    cb: (err: any, data?: DeleteCertificateAuthorityAssociationCommandOutput) => void
  ): void;
  deleteCertificateAuthorityAssociation(
    args: DeleteCertificateAuthorityAssociationCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DeleteCertificateAuthorityAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePermissionCommand}
   */
  deletePermission(
    args: DeletePermissionCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DeletePermissionCommandOutput>;
  deletePermission(
    args: DeletePermissionCommandInput,
    cb: (err: any, data?: DeletePermissionCommandOutput) => void
  ): void;
  deletePermission(
    args: DeletePermissionCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DeletePermissionCommandOutput) => void
  ): void;

  /**
   * @see {@link DeletePolicyCommand}
   */
  deletePolicy(
    args: DeletePolicyCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DeletePolicyCommandOutput>;
  deletePolicy(
    args: DeletePolicyCommandInput,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;
  deletePolicy(
    args: DeletePolicyCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DeletePolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateAuthorityCommand}
   */
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DescribeCertificateAuthorityCommandOutput>;
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    cb: (err: any, data?: DescribeCertificateAuthorityCommandOutput) => void
  ): void;
  describeCertificateAuthority(
    args: DescribeCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DescribeCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCertificateAuthorityAuditReportCommand}
   */
  describeCertificateAuthorityAuditReport(
    args: DescribeCertificateAuthorityAuditReportCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<DescribeCertificateAuthorityAuditReportCommandOutput>;
  describeCertificateAuthorityAuditReport(
    args: DescribeCertificateAuthorityAuditReportCommandInput,
    cb: (err: any, data?: DescribeCertificateAuthorityAuditReportCommandOutput) => void
  ): void;
  describeCertificateAuthorityAuditReport(
    args: DescribeCertificateAuthorityAuditReportCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: DescribeCertificateAuthorityAuditReportCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCertificateCommand}
   */
  getCertificate(
    args: GetCertificateCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<GetCertificateCommandOutput>;
  getCertificate(
    args: GetCertificateCommandInput,
    cb: (err: any, data?: GetCertificateCommandOutput) => void
  ): void;
  getCertificate(
    args: GetCertificateCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: GetCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCertificateAuthorityCertificateCommand}
   */
  getCertificateAuthorityCertificate(
    args: GetCertificateAuthorityCertificateCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<GetCertificateAuthorityCertificateCommandOutput>;
  getCertificateAuthorityCertificate(
    args: GetCertificateAuthorityCertificateCommandInput,
    cb: (err: any, data?: GetCertificateAuthorityCertificateCommandOutput) => void
  ): void;
  getCertificateAuthorityCertificate(
    args: GetCertificateAuthorityCertificateCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: GetCertificateAuthorityCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCertificateAuthorityCsrCommand}
   */
  getCertificateAuthorityCsr(
    args: GetCertificateAuthorityCsrCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<GetCertificateAuthorityCsrCommandOutput>;
  getCertificateAuthorityCsr(
    args: GetCertificateAuthorityCsrCommandInput,
    cb: (err: any, data?: GetCertificateAuthorityCsrCommandOutput) => void
  ): void;
  getCertificateAuthorityCsr(
    args: GetCertificateAuthorityCsrCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: GetCertificateAuthorityCsrCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPolicyCommand}
   */
  getPolicy(
    args: GetPolicyCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<GetPolicyCommandOutput>;
  getPolicy(
    args: GetPolicyCommandInput,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;
  getPolicy(
    args: GetPolicyCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: GetPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link ImportCertificateAuthorityCertificateCommand}
   */
  importCertificateAuthorityCertificate(
    args: ImportCertificateAuthorityCertificateCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ImportCertificateAuthorityCertificateCommandOutput>;
  importCertificateAuthorityCertificate(
    args: ImportCertificateAuthorityCertificateCommandInput,
    cb: (err: any, data?: ImportCertificateAuthorityCertificateCommandOutput) => void
  ): void;
  importCertificateAuthorityCertificate(
    args: ImportCertificateAuthorityCertificateCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ImportCertificateAuthorityCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link IssueCertificateCommand}
   */
  issueCertificate(
    args: IssueCertificateCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<IssueCertificateCommandOutput>;
  issueCertificate(
    args: IssueCertificateCommandInput,
    cb: (err: any, data?: IssueCertificateCommandOutput) => void
  ): void;
  issueCertificate(
    args: IssueCertificateCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: IssueCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAuthoritiesCommand}
   */
  listCertificateAuthorities(): Promise<ListCertificateAuthoritiesCommandOutput>;
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ListCertificateAuthoritiesCommandOutput>;
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    cb: (err: any, data?: ListCertificateAuthoritiesCommandOutput) => void
  ): void;
  listCertificateAuthorities(
    args: ListCertificateAuthoritiesCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ListCertificateAuthoritiesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAuthorityAssociationsCommand}
   */
  listCertificateAuthorityAssociations(
    args: ListCertificateAuthorityAssociationsCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ListCertificateAuthorityAssociationsCommandOutput>;
  listCertificateAuthorityAssociations(
    args: ListCertificateAuthorityAssociationsCommandInput,
    cb: (err: any, data?: ListCertificateAuthorityAssociationsCommandOutput) => void
  ): void;
  listCertificateAuthorityAssociations(
    args: ListCertificateAuthorityAssociationsCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ListCertificateAuthorityAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAuthorityReplicasCommand}
   */
  listCertificateAuthorityReplicas(
    args: ListCertificateAuthorityReplicasCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ListCertificateAuthorityReplicasCommandOutput>;
  listCertificateAuthorityReplicas(
    args: ListCertificateAuthorityReplicasCommandInput,
    cb: (err: any, data?: ListCertificateAuthorityReplicasCommandOutput) => void
  ): void;
  listCertificateAuthorityReplicas(
    args: ListCertificateAuthorityReplicasCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ListCertificateAuthorityReplicasCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPermissionsCommand}
   */
  listPermissions(
    args: ListPermissionsCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ListPermissionsCommandOutput>;
  listPermissions(
    args: ListPermissionsCommandInput,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;
  listPermissions(
    args: ListPermissionsCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ListPermissionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsCommand}
   */
  listTags(
    args: ListTagsCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<ListTagsCommandOutput>;
  listTags(
    args: ListTagsCommandInput,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;
  listTags(
    args: ListTagsCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: ListTagsCommandOutput) => void
  ): void;

  /**
   * @see {@link PutPolicyCommand}
   */
  putPolicy(
    args: PutPolicyCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<PutPolicyCommandOutput>;
  putPolicy(
    args: PutPolicyCommandInput,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;
  putPolicy(
    args: PutPolicyCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: PutPolicyCommandOutput) => void
  ): void;

  /**
   * @see {@link RestoreCertificateAuthorityCommand}
   */
  restoreCertificateAuthority(
    args: RestoreCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<RestoreCertificateAuthorityCommandOutput>;
  restoreCertificateAuthority(
    args: RestoreCertificateAuthorityCommandInput,
    cb: (err: any, data?: RestoreCertificateAuthorityCommandOutput) => void
  ): void;
  restoreCertificateAuthority(
    args: RestoreCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: RestoreCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link RevokeCertificateCommand}
   */
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<RevokeCertificateCommandOutput>;
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    cb: (err: any, data?: RevokeCertificateCommandOutput) => void
  ): void;
  revokeCertificate(
    args: RevokeCertificateCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: RevokeCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link TagCertificateAuthorityCommand}
   */
  tagCertificateAuthority(
    args: TagCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<TagCertificateAuthorityCommandOutput>;
  tagCertificateAuthority(
    args: TagCertificateAuthorityCommandInput,
    cb: (err: any, data?: TagCertificateAuthorityCommandOutput) => void
  ): void;
  tagCertificateAuthority(
    args: TagCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: TagCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagCertificateAuthorityCommand}
   */
  untagCertificateAuthority(
    args: UntagCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<UntagCertificateAuthorityCommandOutput>;
  untagCertificateAuthority(
    args: UntagCertificateAuthorityCommandInput,
    cb: (err: any, data?: UntagCertificateAuthorityCommandOutput) => void
  ): void;
  untagCertificateAuthority(
    args: UntagCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: UntagCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCertificateAuthorityCommand}
   */
  updateCertificateAuthority(
    args: UpdateCertificateAuthorityCommandInput,
    options?: ACMPCARequestOptions
  ): Promise<UpdateCertificateAuthorityCommandOutput>;
  updateCertificateAuthority(
    args: UpdateCertificateAuthorityCommandInput,
    cb: (err: any, data?: UpdateCertificateAuthorityCommandOutput) => void
  ): void;
  updateCertificateAuthority(
    args: UpdateCertificateAuthorityCommandInput,
    options: ACMPCARequestOptions,
    cb: (err: any, data?: UpdateCertificateAuthorityCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAuthoritiesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateAuthoritiesCommandOutput}.
   */
  paginateListCertificateAuthorities(
    args?: ListCertificateAuthoritiesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateAuthoritiesCommandOutput, NonNullable<ListCertificateAuthoritiesCommandOutput["CertificateAuthorities"]>[number]>;

  /**
   * @see {@link ListCertificateAuthorityAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateAuthorityAssociationsCommandOutput}.
   */
  paginateListCertificateAuthorityAssociations(
    args: ListCertificateAuthorityAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateAuthorityAssociationsCommandOutput, NonNullable<ListCertificateAuthorityAssociationsCommandOutput["Associations"]>[number]>;

  /**
   * @see {@link ListCertificateAuthorityReplicasCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateAuthorityReplicasCommandOutput}.
   */
  paginateListCertificateAuthorityReplicas(
    args: ListCertificateAuthorityReplicasCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateAuthorityReplicasCommandOutput, NonNullable<ListCertificateAuthorityReplicasCommandOutput["Replicas"]>[number]>;

  /**
   * @see {@link ListPermissionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPermissionsCommandOutput}.
   */
  paginateListPermissions(
    args: ListPermissionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPermissionsCommandOutput, NonNullable<ListPermissionsCommandOutput["Permissions"]>[number]>;

  /**
   * @see {@link ListTagsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListTagsCommandOutput}.
   */
  paginateListTags(
    args: ListTagsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListTagsCommandOutput, NonNullable<ListTagsCommandOutput["Tags"]>[number]>;

  /**
   * @see {@link DescribeCertificateAuthorityAuditReportCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilAuditReportCreated(
    args: DescribeCertificateAuthorityAuditReportCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACMPCA>, "client">
  ): Promise<WaiterResult<DescribeCertificateAuthorityAuditReportCommandOutput>>;

  /**
   * @see {@link GetCertificateCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateIssued(
    args: GetCertificateCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACMPCA>, "client">
  ): Promise<WaiterResult<GetCertificateCommandOutput>>;

  /**
   * @see {@link GetCertificateAuthorityCsrCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateAuthorityCSRCreated(
    args: GetCertificateAuthorityCsrCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<ACMPCA>, "client">
  ): Promise<WaiterResult<GetCertificateAuthorityCsrCommandOutput>>;
}

/**
 * This is the *Amazon Web Services Private Certificate Authority API Reference*. It provides descriptions, syntax, and usage examples for
 * each of the actions and data types involved in creating and managing a private certificate authority (CA) for your organization.
 *
 * The documentation for each action shows the API request parameters and the JSON response. Alternatively, you can use one of the Amazon
 * Web Services SDKs to access an API that is tailored to the programming language or platform that you prefer. For more information, see
 * [Amazon Web Services SDKs](https://aws.amazon.com/tools/#SDKs).
 *
 * Each Amazon Web Services Private CA API operation has a quota that determines the number of times the operation can be called per
 * second. Amazon Web Services Private CA throttles API requests at different rates depending on the operation. Throttling means that
 * Amazon Web Services Private CA rejects an otherwise valid request because the request exceeds the operation's quota for the number of
 * requests per second. When a request is throttled, Amazon Web Services Private CA returns a
 * [ThrottlingException](https://docs.aws.amazon.com/privateca/latest/APIReference/CommonErrors.html) error. Amazon Web Services Private
 * CA does not guarantee a minimum request rate for APIs.
 *
 * To see an up-to-date list of your Amazon Web Services Private CA quotas, or to request a quota increase, log into your Amazon Web
 * Services account and visit the [Service Quotas](https://console.aws.amazon.com/servicequotas/) console.
 *
 * @public
 */
export class ACMPCA extends ACMPCAClient implements ACMPCA {}
createAggregatedClient(commands, ACMPCA, { paginators, waiters });
