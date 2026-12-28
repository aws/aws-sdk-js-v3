// smithy-typescript generated code
import { type WaiterResult, createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
  WaiterConfiguration,
} from "@smithy/types";

import {
  type AcceptLinkCommandInput,
  type AcceptLinkCommandOutput,
  AcceptLinkCommand,
} from "./commands/AcceptLinkCommand";
import {
  type AssociateCertificateCommandInput,
  type AssociateCertificateCommandOutput,
  AssociateCertificateCommand,
} from "./commands/AssociateCertificateCommand";
import {
  type CreateInboundExternalLinkCommandInput,
  type CreateInboundExternalLinkCommandOutput,
  CreateInboundExternalLinkCommand,
} from "./commands/CreateInboundExternalLinkCommand";
import {
  type CreateLinkCommandInput,
  type CreateLinkCommandOutput,
  CreateLinkCommand,
} from "./commands/CreateLinkCommand";
import {
  type CreateLinkRoutingRuleCommandInput,
  type CreateLinkRoutingRuleCommandOutput,
  CreateLinkRoutingRuleCommand,
} from "./commands/CreateLinkRoutingRuleCommand";
import {
  type CreateOutboundExternalLinkCommandInput,
  type CreateOutboundExternalLinkCommandOutput,
  CreateOutboundExternalLinkCommand,
} from "./commands/CreateOutboundExternalLinkCommand";
import {
  type CreateRequesterGatewayCommandInput,
  type CreateRequesterGatewayCommandOutput,
  CreateRequesterGatewayCommand,
} from "./commands/CreateRequesterGatewayCommand";
import {
  type CreateResponderGatewayCommandInput,
  type CreateResponderGatewayCommandOutput,
  CreateResponderGatewayCommand,
} from "./commands/CreateResponderGatewayCommand";
import {
  type DeleteInboundExternalLinkCommandInput,
  type DeleteInboundExternalLinkCommandOutput,
  DeleteInboundExternalLinkCommand,
} from "./commands/DeleteInboundExternalLinkCommand";
import {
  type DeleteLinkCommandInput,
  type DeleteLinkCommandOutput,
  DeleteLinkCommand,
} from "./commands/DeleteLinkCommand";
import {
  type DeleteLinkRoutingRuleCommandInput,
  type DeleteLinkRoutingRuleCommandOutput,
  DeleteLinkRoutingRuleCommand,
} from "./commands/DeleteLinkRoutingRuleCommand";
import {
  type DeleteOutboundExternalLinkCommandInput,
  type DeleteOutboundExternalLinkCommandOutput,
  DeleteOutboundExternalLinkCommand,
} from "./commands/DeleteOutboundExternalLinkCommand";
import {
  type DeleteRequesterGatewayCommandInput,
  type DeleteRequesterGatewayCommandOutput,
  DeleteRequesterGatewayCommand,
} from "./commands/DeleteRequesterGatewayCommand";
import {
  type DeleteResponderGatewayCommandInput,
  type DeleteResponderGatewayCommandOutput,
  DeleteResponderGatewayCommand,
} from "./commands/DeleteResponderGatewayCommand";
import {
  type DisassociateCertificateCommandInput,
  type DisassociateCertificateCommandOutput,
  DisassociateCertificateCommand,
} from "./commands/DisassociateCertificateCommand";
import {
  type GetAvailableModuleCommandInput,
  type GetAvailableModuleCommandOutput,
  GetAvailableModuleCommand,
} from "./commands/GetAvailableModuleCommand";
import {
  type GetAvailableModuleVersionCommandInput,
  type GetAvailableModuleVersionCommandOutput,
  GetAvailableModuleVersionCommand,
} from "./commands/GetAvailableModuleVersionCommand";
import {
  type GetCertificateAssociationCommandInput,
  type GetCertificateAssociationCommandOutput,
  GetCertificateAssociationCommand,
} from "./commands/GetCertificateAssociationCommand";
import {
  type GetInboundExternalLinkCommandInput,
  type GetInboundExternalLinkCommandOutput,
  GetInboundExternalLinkCommand,
} from "./commands/GetInboundExternalLinkCommand";
import { type GetLinkCommandInput, type GetLinkCommandOutput, GetLinkCommand } from "./commands/GetLinkCommand";
import {
  type GetLinkRoutingRuleCommandInput,
  type GetLinkRoutingRuleCommandOutput,
  GetLinkRoutingRuleCommand,
} from "./commands/GetLinkRoutingRuleCommand";
import {
  type GetOutboundExternalLinkCommandInput,
  type GetOutboundExternalLinkCommandOutput,
  GetOutboundExternalLinkCommand,
} from "./commands/GetOutboundExternalLinkCommand";
import {
  type GetRequesterGatewayCommandInput,
  type GetRequesterGatewayCommandOutput,
  GetRequesterGatewayCommand,
} from "./commands/GetRequesterGatewayCommand";
import {
  type GetResponderGatewayCommandInput,
  type GetResponderGatewayCommandOutput,
  GetResponderGatewayCommand,
} from "./commands/GetResponderGatewayCommand";
import { type GetUpdateCommandInput, type GetUpdateCommandOutput, GetUpdateCommand } from "./commands/GetUpdateCommand";
import {
  type ListAvailableModulesCommandInput,
  type ListAvailableModulesCommandOutput,
  ListAvailableModulesCommand,
} from "./commands/ListAvailableModulesCommand";
import {
  type ListAvailableModuleVersionsCommandInput,
  type ListAvailableModuleVersionsCommandOutput,
  ListAvailableModuleVersionsCommand,
} from "./commands/ListAvailableModuleVersionsCommand";
import {
  type ListCertificateAssociationsCommandInput,
  type ListCertificateAssociationsCommandOutput,
  ListCertificateAssociationsCommand,
} from "./commands/ListCertificateAssociationsCommand";
import {
  type ListLinkRoutingRulesCommandInput,
  type ListLinkRoutingRulesCommandOutput,
  ListLinkRoutingRulesCommand,
} from "./commands/ListLinkRoutingRulesCommand";
import { type ListLinksCommandInput, type ListLinksCommandOutput, ListLinksCommand } from "./commands/ListLinksCommand";
import {
  type ListRequesterGatewaysCommandInput,
  type ListRequesterGatewaysCommandOutput,
  ListRequesterGatewaysCommand,
} from "./commands/ListRequesterGatewaysCommand";
import {
  type ListResponderGatewaysCommandInput,
  type ListResponderGatewaysCommandOutput,
  ListResponderGatewaysCommand,
} from "./commands/ListResponderGatewaysCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListUpdatesCommandInput,
  type ListUpdatesCommandOutput,
  ListUpdatesCommand,
} from "./commands/ListUpdatesCommand";
import {
  type PutLinkFlowsCommandInput,
  type PutLinkFlowsCommandOutput,
  PutLinkFlowsCommand,
} from "./commands/PutLinkFlowsCommand";
import {
  type RejectLinkCommandInput,
  type RejectLinkCommandOutput,
  RejectLinkCommand,
} from "./commands/RejectLinkCommand";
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
  type UpdateLinkCommandInput,
  type UpdateLinkCommandOutput,
  UpdateLinkCommand,
} from "./commands/UpdateLinkCommand";
import {
  type UpdateLinkModuleFlowCommandInput,
  type UpdateLinkModuleFlowCommandOutput,
  UpdateLinkModuleFlowCommand,
} from "./commands/UpdateLinkModuleFlowCommand";
import {
  type UpdateLinkRoutingRuleCommandInput,
  type UpdateLinkRoutingRuleCommandOutput,
  UpdateLinkRoutingRuleCommand,
} from "./commands/UpdateLinkRoutingRuleCommand";
import {
  type UpdateRequesterGatewayCommandInput,
  type UpdateRequesterGatewayCommandOutput,
  UpdateRequesterGatewayCommand,
} from "./commands/UpdateRequesterGatewayCommand";
import {
  type UpdateResponderGatewayCommandInput,
  type UpdateResponderGatewayCommandOutput,
  UpdateResponderGatewayCommand,
} from "./commands/UpdateResponderGatewayCommand";
import type { ResourceNotFoundException } from "./models/errors";
import type { RTBFabricServiceException } from "./models/RTBFabricServiceException";
import { paginateListAvailableModules } from "./pagination/ListAvailableModulesPaginator";
import { paginateListAvailableModuleVersions } from "./pagination/ListAvailableModuleVersionsPaginator";
import { paginateListCertificateAssociations } from "./pagination/ListCertificateAssociationsPaginator";
import { paginateListLinkRoutingRules } from "./pagination/ListLinkRoutingRulesPaginator";
import { paginateListLinks } from "./pagination/ListLinksPaginator";
import { paginateListRequesterGateways } from "./pagination/ListRequesterGatewaysPaginator";
import { paginateListResponderGateways } from "./pagination/ListResponderGatewaysPaginator";
import { paginateListUpdates } from "./pagination/ListUpdatesPaginator";
import { RTBFabricClient } from "./RTBFabricClient";
import { waitUntilCertificateAssociated } from "./waiters/waitForCertificateAssociated";
import { waitUntilCertificateDisassociated } from "./waiters/waitForCertificateDisassociated";
import { waitUntilInboundExternalLinkActive } from "./waiters/waitForInboundExternalLinkActive";
import { waitUntilInboundExternalLinkDeleted } from "./waiters/waitForInboundExternalLinkDeleted";
import { waitUntilLinkAccepted } from "./waiters/waitForLinkAccepted";
import { waitUntilLinkActive } from "./waiters/waitForLinkActive";
import { waitUntilLinkDeleted } from "./waiters/waitForLinkDeleted";
import { waitUntilLinkRoutingRuleActive } from "./waiters/waitForLinkRoutingRuleActive";
import { waitUntilLinkRoutingRuleDeleted } from "./waiters/waitForLinkRoutingRuleDeleted";
import { waitUntilOutboundExternalLinkActive } from "./waiters/waitForOutboundExternalLinkActive";
import { waitUntilOutboundExternalLinkDeleted } from "./waiters/waitForOutboundExternalLinkDeleted";
import { waitUntilRequesterGatewayActive } from "./waiters/waitForRequesterGatewayActive";
import { waitUntilRequesterGatewayDeleted } from "./waiters/waitForRequesterGatewayDeleted";
import { waitUntilResponderGatewayActive } from "./waiters/waitForResponderGatewayActive";
import { waitUntilResponderGatewayDeleted } from "./waiters/waitForResponderGatewayDeleted";

const commands = {
  AcceptLinkCommand,
  AssociateCertificateCommand,
  CreateInboundExternalLinkCommand,
  CreateLinkCommand,
  CreateLinkRoutingRuleCommand,
  CreateOutboundExternalLinkCommand,
  CreateRequesterGatewayCommand,
  CreateResponderGatewayCommand,
  DeleteInboundExternalLinkCommand,
  DeleteLinkCommand,
  DeleteLinkRoutingRuleCommand,
  DeleteOutboundExternalLinkCommand,
  DeleteRequesterGatewayCommand,
  DeleteResponderGatewayCommand,
  DisassociateCertificateCommand,
  GetAvailableModuleCommand,
  GetAvailableModuleVersionCommand,
  GetCertificateAssociationCommand,
  GetInboundExternalLinkCommand,
  GetLinkCommand,
  GetLinkRoutingRuleCommand,
  GetOutboundExternalLinkCommand,
  GetRequesterGatewayCommand,
  GetResponderGatewayCommand,
  GetUpdateCommand,
  ListAvailableModulesCommand,
  ListAvailableModuleVersionsCommand,
  ListCertificateAssociationsCommand,
  ListLinkRoutingRulesCommand,
  ListLinksCommand,
  ListRequesterGatewaysCommand,
  ListResponderGatewaysCommand,
  ListTagsForResourceCommand,
  ListUpdatesCommand,
  PutLinkFlowsCommand,
  RejectLinkCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateLinkCommand,
  UpdateLinkModuleFlowCommand,
  UpdateLinkRoutingRuleCommand,
  UpdateRequesterGatewayCommand,
  UpdateResponderGatewayCommand,
};
const paginators = {
  paginateListAvailableModules,
  paginateListAvailableModuleVersions,
  paginateListCertificateAssociations,
  paginateListLinkRoutingRules,
  paginateListLinks,
  paginateListRequesterGateways,
  paginateListResponderGateways,
  paginateListUpdates,
};
const waiters = {
  waitUntilCertificateAssociated,
  waitUntilCertificateDisassociated,
  waitUntilInboundExternalLinkActive,
  waitUntilInboundExternalLinkDeleted,
  waitUntilLinkAccepted,
  waitUntilLinkActive,
  waitUntilLinkDeleted,
  waitUntilLinkRoutingRuleActive,
  waitUntilLinkRoutingRuleDeleted,
  waitUntilOutboundExternalLinkActive,
  waitUntilOutboundExternalLinkDeleted,
  waitUntilRequesterGatewayActive,
  waitUntilRequesterGatewayDeleted,
  waitUntilResponderGatewayActive,
  waitUntilResponderGatewayDeleted,
};

/**
 * @public
 */
export interface RTBFabricRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface RTBFabric {
  /**
   * @see {@link AcceptLinkCommand}
   */
  acceptLink(
    args: AcceptLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<AcceptLinkCommandOutput>;
  acceptLink(
    args: AcceptLinkCommandInput,
    cb: (err: any, data?: AcceptLinkCommandOutput) => void
  ): void;
  acceptLink(
    args: AcceptLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: AcceptLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link AssociateCertificateCommand}
   */
  associateCertificate(
    args: AssociateCertificateCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<AssociateCertificateCommandOutput>;
  associateCertificate(
    args: AssociateCertificateCommandInput,
    cb: (err: any, data?: AssociateCertificateCommandOutput) => void
  ): void;
  associateCertificate(
    args: AssociateCertificateCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: AssociateCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateInboundExternalLinkCommand}
   */
  createInboundExternalLink(
    args: CreateInboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateInboundExternalLinkCommandOutput>;
  createInboundExternalLink(
    args: CreateInboundExternalLinkCommandInput,
    cb: (err: any, data?: CreateInboundExternalLinkCommandOutput) => void
  ): void;
  createInboundExternalLink(
    args: CreateInboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateInboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLinkCommand}
   */
  createLink(
    args: CreateLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateLinkCommandOutput>;
  createLink(
    args: CreateLinkCommandInput,
    cb: (err: any, data?: CreateLinkCommandOutput) => void
  ): void;
  createLink(
    args: CreateLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateLinkRoutingRuleCommand}
   */
  createLinkRoutingRule(
    args: CreateLinkRoutingRuleCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateLinkRoutingRuleCommandOutput>;
  createLinkRoutingRule(
    args: CreateLinkRoutingRuleCommandInput,
    cb: (err: any, data?: CreateLinkRoutingRuleCommandOutput) => void
  ): void;
  createLinkRoutingRule(
    args: CreateLinkRoutingRuleCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateLinkRoutingRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateOutboundExternalLinkCommand}
   */
  createOutboundExternalLink(
    args: CreateOutboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateOutboundExternalLinkCommandOutput>;
  createOutboundExternalLink(
    args: CreateOutboundExternalLinkCommandInput,
    cb: (err: any, data?: CreateOutboundExternalLinkCommandOutput) => void
  ): void;
  createOutboundExternalLink(
    args: CreateOutboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateOutboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateRequesterGatewayCommand}
   */
  createRequesterGateway(
    args: CreateRequesterGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateRequesterGatewayCommandOutput>;
  createRequesterGateway(
    args: CreateRequesterGatewayCommandInput,
    cb: (err: any, data?: CreateRequesterGatewayCommandOutput) => void
  ): void;
  createRequesterGateway(
    args: CreateRequesterGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateRequesterGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateResponderGatewayCommand}
   */
  createResponderGateway(
    args: CreateResponderGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<CreateResponderGatewayCommandOutput>;
  createResponderGateway(
    args: CreateResponderGatewayCommandInput,
    cb: (err: any, data?: CreateResponderGatewayCommandOutput) => void
  ): void;
  createResponderGateway(
    args: CreateResponderGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: CreateResponderGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteInboundExternalLinkCommand}
   */
  deleteInboundExternalLink(
    args: DeleteInboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteInboundExternalLinkCommandOutput>;
  deleteInboundExternalLink(
    args: DeleteInboundExternalLinkCommandInput,
    cb: (err: any, data?: DeleteInboundExternalLinkCommandOutput) => void
  ): void;
  deleteInboundExternalLink(
    args: DeleteInboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteInboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLinkCommand}
   */
  deleteLink(
    args: DeleteLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteLinkCommandOutput>;
  deleteLink(
    args: DeleteLinkCommandInput,
    cb: (err: any, data?: DeleteLinkCommandOutput) => void
  ): void;
  deleteLink(
    args: DeleteLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteLinkRoutingRuleCommand}
   */
  deleteLinkRoutingRule(
    args: DeleteLinkRoutingRuleCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteLinkRoutingRuleCommandOutput>;
  deleteLinkRoutingRule(
    args: DeleteLinkRoutingRuleCommandInput,
    cb: (err: any, data?: DeleteLinkRoutingRuleCommandOutput) => void
  ): void;
  deleteLinkRoutingRule(
    args: DeleteLinkRoutingRuleCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteLinkRoutingRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteOutboundExternalLinkCommand}
   */
  deleteOutboundExternalLink(
    args: DeleteOutboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteOutboundExternalLinkCommandOutput>;
  deleteOutboundExternalLink(
    args: DeleteOutboundExternalLinkCommandInput,
    cb: (err: any, data?: DeleteOutboundExternalLinkCommandOutput) => void
  ): void;
  deleteOutboundExternalLink(
    args: DeleteOutboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteOutboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteRequesterGatewayCommand}
   */
  deleteRequesterGateway(
    args: DeleteRequesterGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteRequesterGatewayCommandOutput>;
  deleteRequesterGateway(
    args: DeleteRequesterGatewayCommandInput,
    cb: (err: any, data?: DeleteRequesterGatewayCommandOutput) => void
  ): void;
  deleteRequesterGateway(
    args: DeleteRequesterGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteRequesterGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteResponderGatewayCommand}
   */
  deleteResponderGateway(
    args: DeleteResponderGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DeleteResponderGatewayCommandOutput>;
  deleteResponderGateway(
    args: DeleteResponderGatewayCommandInput,
    cb: (err: any, data?: DeleteResponderGatewayCommandOutput) => void
  ): void;
  deleteResponderGateway(
    args: DeleteResponderGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DeleteResponderGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateCertificateCommand}
   */
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<DisassociateCertificateCommandOutput>;
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    cb: (err: any, data?: DisassociateCertificateCommandOutput) => void
  ): void;
  disassociateCertificate(
    args: DisassociateCertificateCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: DisassociateCertificateCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAvailableModuleCommand}
   */
  getAvailableModule(
    args: GetAvailableModuleCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetAvailableModuleCommandOutput>;
  getAvailableModule(
    args: GetAvailableModuleCommandInput,
    cb: (err: any, data?: GetAvailableModuleCommandOutput) => void
  ): void;
  getAvailableModule(
    args: GetAvailableModuleCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetAvailableModuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAvailableModuleVersionCommand}
   */
  getAvailableModuleVersion(
    args: GetAvailableModuleVersionCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetAvailableModuleVersionCommandOutput>;
  getAvailableModuleVersion(
    args: GetAvailableModuleVersionCommandInput,
    cb: (err: any, data?: GetAvailableModuleVersionCommandOutput) => void
  ): void;
  getAvailableModuleVersion(
    args: GetAvailableModuleVersionCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetAvailableModuleVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link GetCertificateAssociationCommand}
   */
  getCertificateAssociation(
    args: GetCertificateAssociationCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetCertificateAssociationCommandOutput>;
  getCertificateAssociation(
    args: GetCertificateAssociationCommandInput,
    cb: (err: any, data?: GetCertificateAssociationCommandOutput) => void
  ): void;
  getCertificateAssociation(
    args: GetCertificateAssociationCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetCertificateAssociationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetInboundExternalLinkCommand}
   */
  getInboundExternalLink(
    args: GetInboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetInboundExternalLinkCommandOutput>;
  getInboundExternalLink(
    args: GetInboundExternalLinkCommandInput,
    cb: (err: any, data?: GetInboundExternalLinkCommandOutput) => void
  ): void;
  getInboundExternalLink(
    args: GetInboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetInboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLinkCommand}
   */
  getLink(
    args: GetLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetLinkCommandOutput>;
  getLink(
    args: GetLinkCommandInput,
    cb: (err: any, data?: GetLinkCommandOutput) => void
  ): void;
  getLink(
    args: GetLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetLinkRoutingRuleCommand}
   */
  getLinkRoutingRule(
    args: GetLinkRoutingRuleCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetLinkRoutingRuleCommandOutput>;
  getLinkRoutingRule(
    args: GetLinkRoutingRuleCommandInput,
    cb: (err: any, data?: GetLinkRoutingRuleCommandOutput) => void
  ): void;
  getLinkRoutingRule(
    args: GetLinkRoutingRuleCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetLinkRoutingRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOutboundExternalLinkCommand}
   */
  getOutboundExternalLink(
    args: GetOutboundExternalLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetOutboundExternalLinkCommandOutput>;
  getOutboundExternalLink(
    args: GetOutboundExternalLinkCommandInput,
    cb: (err: any, data?: GetOutboundExternalLinkCommandOutput) => void
  ): void;
  getOutboundExternalLink(
    args: GetOutboundExternalLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetOutboundExternalLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link GetRequesterGatewayCommand}
   */
  getRequesterGateway(
    args: GetRequesterGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetRequesterGatewayCommandOutput>;
  getRequesterGateway(
    args: GetRequesterGatewayCommandInput,
    cb: (err: any, data?: GetRequesterGatewayCommandOutput) => void
  ): void;
  getRequesterGateway(
    args: GetRequesterGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetRequesterGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link GetResponderGatewayCommand}
   */
  getResponderGateway(
    args: GetResponderGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetResponderGatewayCommandOutput>;
  getResponderGateway(
    args: GetResponderGatewayCommandInput,
    cb: (err: any, data?: GetResponderGatewayCommandOutput) => void
  ): void;
  getResponderGateway(
    args: GetResponderGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetResponderGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link GetUpdateCommand}
   */
  getUpdate(
    args: GetUpdateCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<GetUpdateCommandOutput>;
  getUpdate(
    args: GetUpdateCommandInput,
    cb: (err: any, data?: GetUpdateCommandOutput) => void
  ): void;
  getUpdate(
    args: GetUpdateCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: GetUpdateCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableModulesCommand}
   */
  listAvailableModules(): Promise<ListAvailableModulesCommandOutput>;
  listAvailableModules(
    args: ListAvailableModulesCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListAvailableModulesCommandOutput>;
  listAvailableModules(
    args: ListAvailableModulesCommandInput,
    cb: (err: any, data?: ListAvailableModulesCommandOutput) => void
  ): void;
  listAvailableModules(
    args: ListAvailableModulesCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListAvailableModulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableModuleVersionsCommand}
   */
  listAvailableModuleVersions(
    args: ListAvailableModuleVersionsCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListAvailableModuleVersionsCommandOutput>;
  listAvailableModuleVersions(
    args: ListAvailableModuleVersionsCommandInput,
    cb: (err: any, data?: ListAvailableModuleVersionsCommandOutput) => void
  ): void;
  listAvailableModuleVersions(
    args: ListAvailableModuleVersionsCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListAvailableModuleVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCertificateAssociationsCommand}
   */
  listCertificateAssociations(
    args: ListCertificateAssociationsCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListCertificateAssociationsCommandOutput>;
  listCertificateAssociations(
    args: ListCertificateAssociationsCommandInput,
    cb: (err: any, data?: ListCertificateAssociationsCommandOutput) => void
  ): void;
  listCertificateAssociations(
    args: ListCertificateAssociationsCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListCertificateAssociationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLinkRoutingRulesCommand}
   */
  listLinkRoutingRules(
    args: ListLinkRoutingRulesCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListLinkRoutingRulesCommandOutput>;
  listLinkRoutingRules(
    args: ListLinkRoutingRulesCommandInput,
    cb: (err: any, data?: ListLinkRoutingRulesCommandOutput) => void
  ): void;
  listLinkRoutingRules(
    args: ListLinkRoutingRulesCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListLinkRoutingRulesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListLinksCommand}
   */
  listLinks(
    args: ListLinksCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListLinksCommandOutput>;
  listLinks(
    args: ListLinksCommandInput,
    cb: (err: any, data?: ListLinksCommandOutput) => void
  ): void;
  listLinks(
    args: ListLinksCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListLinksCommandOutput) => void
  ): void;

  /**
   * @see {@link ListRequesterGatewaysCommand}
   */
  listRequesterGateways(): Promise<ListRequesterGatewaysCommandOutput>;
  listRequesterGateways(
    args: ListRequesterGatewaysCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListRequesterGatewaysCommandOutput>;
  listRequesterGateways(
    args: ListRequesterGatewaysCommandInput,
    cb: (err: any, data?: ListRequesterGatewaysCommandOutput) => void
  ): void;
  listRequesterGateways(
    args: ListRequesterGatewaysCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListRequesterGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListResponderGatewaysCommand}
   */
  listResponderGateways(): Promise<ListResponderGatewaysCommandOutput>;
  listResponderGateways(
    args: ListResponderGatewaysCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListResponderGatewaysCommandOutput>;
  listResponderGateways(
    args: ListResponderGatewaysCommandInput,
    cb: (err: any, data?: ListResponderGatewaysCommandOutput) => void
  ): void;
  listResponderGateways(
    args: ListResponderGatewaysCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListResponderGatewaysCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListUpdatesCommand}
   */
  listUpdates(
    args: ListUpdatesCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<ListUpdatesCommandOutput>;
  listUpdates(
    args: ListUpdatesCommandInput,
    cb: (err: any, data?: ListUpdatesCommandOutput) => void
  ): void;
  listUpdates(
    args: ListUpdatesCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: ListUpdatesCommandOutput) => void
  ): void;

  /**
   * @see {@link PutLinkFlowsCommand}
   */
  putLinkFlows(
    args: PutLinkFlowsCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<PutLinkFlowsCommandOutput>;
  putLinkFlows(
    args: PutLinkFlowsCommandInput,
    cb: (err: any, data?: PutLinkFlowsCommandOutput) => void
  ): void;
  putLinkFlows(
    args: PutLinkFlowsCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: PutLinkFlowsCommandOutput) => void
  ): void;

  /**
   * @see {@link RejectLinkCommand}
   */
  rejectLink(
    args: RejectLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<RejectLinkCommandOutput>;
  rejectLink(
    args: RejectLinkCommandInput,
    cb: (err: any, data?: RejectLinkCommandOutput) => void
  ): void;
  rejectLink(
    args: RejectLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: RejectLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLinkCommand}
   */
  updateLink(
    args: UpdateLinkCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UpdateLinkCommandOutput>;
  updateLink(
    args: UpdateLinkCommandInput,
    cb: (err: any, data?: UpdateLinkCommandOutput) => void
  ): void;
  updateLink(
    args: UpdateLinkCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UpdateLinkCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLinkModuleFlowCommand}
   */
  updateLinkModuleFlow(
    args: UpdateLinkModuleFlowCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UpdateLinkModuleFlowCommandOutput>;
  updateLinkModuleFlow(
    args: UpdateLinkModuleFlowCommandInput,
    cb: (err: any, data?: UpdateLinkModuleFlowCommandOutput) => void
  ): void;
  updateLinkModuleFlow(
    args: UpdateLinkModuleFlowCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UpdateLinkModuleFlowCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateLinkRoutingRuleCommand}
   */
  updateLinkRoutingRule(
    args: UpdateLinkRoutingRuleCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UpdateLinkRoutingRuleCommandOutput>;
  updateLinkRoutingRule(
    args: UpdateLinkRoutingRuleCommandInput,
    cb: (err: any, data?: UpdateLinkRoutingRuleCommandOutput) => void
  ): void;
  updateLinkRoutingRule(
    args: UpdateLinkRoutingRuleCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UpdateLinkRoutingRuleCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateRequesterGatewayCommand}
   */
  updateRequesterGateway(
    args: UpdateRequesterGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UpdateRequesterGatewayCommandOutput>;
  updateRequesterGateway(
    args: UpdateRequesterGatewayCommandInput,
    cb: (err: any, data?: UpdateRequesterGatewayCommandOutput) => void
  ): void;
  updateRequesterGateway(
    args: UpdateRequesterGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UpdateRequesterGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateResponderGatewayCommand}
   */
  updateResponderGateway(
    args: UpdateResponderGatewayCommandInput,
    options?: RTBFabricRequestOptions
  ): Promise<UpdateResponderGatewayCommandOutput>;
  updateResponderGateway(
    args: UpdateResponderGatewayCommandInput,
    cb: (err: any, data?: UpdateResponderGatewayCommandOutput) => void
  ): void;
  updateResponderGateway(
    args: UpdateResponderGatewayCommandInput,
    options: RTBFabricRequestOptions,
    cb: (err: any, data?: UpdateResponderGatewayCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAvailableModulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAvailableModulesCommandOutput}.
   */
  paginateListAvailableModules(
    args?: ListAvailableModulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAvailableModulesCommandOutput, NonNullable<ListAvailableModulesCommandOutput["modules"]>[number]>;

  /**
   * @see {@link ListAvailableModuleVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAvailableModuleVersionsCommandOutput}.
   */
  paginateListAvailableModuleVersions(
    args: ListAvailableModuleVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAvailableModuleVersionsCommandOutput, NonNullable<ListAvailableModuleVersionsCommandOutput["versions"]>[number]>;

  /**
   * @see {@link ListCertificateAssociationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCertificateAssociationsCommandOutput}.
   */
  paginateListCertificateAssociations(
    args: ListCertificateAssociationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCertificateAssociationsCommandOutput, NonNullable<ListCertificateAssociationsCommandOutput["certificateAssociations"]>[number]>;

  /**
   * @see {@link ListLinkRoutingRulesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLinkRoutingRulesCommandOutput}.
   */
  paginateListLinkRoutingRules(
    args: ListLinkRoutingRulesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLinkRoutingRulesCommandOutput, NonNullable<ListLinkRoutingRulesCommandOutput["rules"]>[number]>;

  /**
   * @see {@link ListLinksCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListLinksCommandOutput}.
   */
  paginateListLinks(
    args: ListLinksCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListLinksCommandOutput, NonNullable<ListLinksCommandOutput["links"]>[number]>;

  /**
   * @see {@link ListRequesterGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListRequesterGatewaysCommandOutput}.
   */
  paginateListRequesterGateways(
    args?: ListRequesterGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListRequesterGatewaysCommandOutput, NonNullable<ListRequesterGatewaysCommandOutput["gatewayIds"]>[number]>;

  /**
   * @see {@link ListResponderGatewaysCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListResponderGatewaysCommandOutput}.
   */
  paginateListResponderGateways(
    args?: ListResponderGatewaysCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListResponderGatewaysCommandOutput, NonNullable<ListResponderGatewaysCommandOutput["gatewayIds"]>[number]>;

  /**
   * @see {@link ListUpdatesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListUpdatesCommandOutput}.
   */
  paginateListUpdates(
    args: ListUpdatesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListUpdatesCommandOutput, NonNullable<ListUpdatesCommandOutput["updates"]>[number]>;

  /**
   * @see {@link GetCertificateAssociationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateAssociated(
    args: GetCertificateAssociationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetCertificateAssociationCommandOutput>>;

  /**
   * @see {@link GetCertificateAssociationCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilCertificateDisassociated(
    args: GetCertificateAssociationCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetCertificateAssociationCommandOutput | ResourceNotFoundException>>;

  /**
   * @see {@link GetInboundExternalLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInboundExternalLinkActive(
    args: GetInboundExternalLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetInboundExternalLinkCommandOutput>>;

  /**
   * @see {@link GetInboundExternalLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilInboundExternalLinkDeleted(
    args: GetInboundExternalLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetInboundExternalLinkCommandOutput>>;

  /**
   * @see {@link GetLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLinkAccepted(
    args: GetLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetLinkCommandOutput>>;

  /**
   * @see {@link GetLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLinkActive(
    args: GetLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetLinkCommandOutput>>;

  /**
   * @see {@link GetLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLinkDeleted(
    args: GetLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetLinkCommandOutput>>;

  /**
   * @see {@link GetLinkRoutingRuleCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLinkRoutingRuleActive(
    args: GetLinkRoutingRuleCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetLinkRoutingRuleCommandOutput>>;

  /**
   * @see {@link GetLinkRoutingRuleCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilLinkRoutingRuleDeleted(
    args: GetLinkRoutingRuleCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetLinkRoutingRuleCommandOutput | ResourceNotFoundException>>;

  /**
   * @see {@link GetOutboundExternalLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilOutboundExternalLinkActive(
    args: GetOutboundExternalLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetOutboundExternalLinkCommandOutput>>;

  /**
   * @see {@link GetOutboundExternalLinkCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilOutboundExternalLinkDeleted(
    args: GetOutboundExternalLinkCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetOutboundExternalLinkCommandOutput>>;

  /**
   * @see {@link GetRequesterGatewayCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilRequesterGatewayActive(
    args: GetRequesterGatewayCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetRequesterGatewayCommandOutput>>;

  /**
   * @see {@link GetRequesterGatewayCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilRequesterGatewayDeleted(
    args: GetRequesterGatewayCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetRequesterGatewayCommandOutput | ResourceNotFoundException>>;

  /**
   * @see {@link GetResponderGatewayCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilResponderGatewayActive(
    args: GetResponderGatewayCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetResponderGatewayCommandOutput>>;

  /**
   * @see {@link GetResponderGatewayCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilResponderGatewayDeleted(
    args: GetResponderGatewayCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<RTBFabric>, "client">
  ): Promise<WaiterResult<GetResponderGatewayCommandOutput | ResourceNotFoundException>>;
}

/**
 * Amazon Web Services RTB Fabric provides secure, low-latency infrastructure for connecting real-time bidding (RTB) applications. Rather
 * than hosting applications directly, RTB Fabric acts as the connecting fabric that enables your applications to communicate efficiently
 * over private networks instead of the public internet. You maintain complete control over your applications, data, and bidding
 * decisions, while RTB Fabric provides the underlying infrastructure for secure, reliable connectivity.
 *
 * You can use these APIs to complete RTB Fabric tasks, such as setting up audit log ingestions or viewing user access. For more
 * information about RTB Fabric, including the required permissions to use the service, see the [Amazon Web Services RTB Fabric User
 * Guide](https://docs.aws.amazon.com/rtb-fabric/latest/userguide/).
 *
 * @public
 */
export class RTBFabric extends RTBFabricClient implements RTBFabric {}
createAggregatedClient(commands, RTBFabric, { paginators, waiters });
