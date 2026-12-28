// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AddCustomRoutingEndpointsCommandInput,
  type AddCustomRoutingEndpointsCommandOutput,
  AddCustomRoutingEndpointsCommand,
} from "./commands/AddCustomRoutingEndpointsCommand";
import {
  type AddEndpointsCommandInput,
  type AddEndpointsCommandOutput,
  AddEndpointsCommand,
} from "./commands/AddEndpointsCommand";
import {
  type AdvertiseByoipCidrCommandInput,
  type AdvertiseByoipCidrCommandOutput,
  AdvertiseByoipCidrCommand,
} from "./commands/AdvertiseByoipCidrCommand";
import {
  type AllowCustomRoutingTrafficCommandInput,
  type AllowCustomRoutingTrafficCommandOutput,
  AllowCustomRoutingTrafficCommand,
} from "./commands/AllowCustomRoutingTrafficCommand";
import {
  type CreateAcceleratorCommandInput,
  type CreateAcceleratorCommandOutput,
  CreateAcceleratorCommand,
} from "./commands/CreateAcceleratorCommand";
import {
  type CreateCrossAccountAttachmentCommandInput,
  type CreateCrossAccountAttachmentCommandOutput,
  CreateCrossAccountAttachmentCommand,
} from "./commands/CreateCrossAccountAttachmentCommand";
import {
  type CreateCustomRoutingAcceleratorCommandInput,
  type CreateCustomRoutingAcceleratorCommandOutput,
  CreateCustomRoutingAcceleratorCommand,
} from "./commands/CreateCustomRoutingAcceleratorCommand";
import {
  type CreateCustomRoutingEndpointGroupCommandInput,
  type CreateCustomRoutingEndpointGroupCommandOutput,
  CreateCustomRoutingEndpointGroupCommand,
} from "./commands/CreateCustomRoutingEndpointGroupCommand";
import {
  type CreateCustomRoutingListenerCommandInput,
  type CreateCustomRoutingListenerCommandOutput,
  CreateCustomRoutingListenerCommand,
} from "./commands/CreateCustomRoutingListenerCommand";
import {
  type CreateEndpointGroupCommandInput,
  type CreateEndpointGroupCommandOutput,
  CreateEndpointGroupCommand,
} from "./commands/CreateEndpointGroupCommand";
import {
  type CreateListenerCommandInput,
  type CreateListenerCommandOutput,
  CreateListenerCommand,
} from "./commands/CreateListenerCommand";
import {
  type DeleteAcceleratorCommandInput,
  type DeleteAcceleratorCommandOutput,
  DeleteAcceleratorCommand,
} from "./commands/DeleteAcceleratorCommand";
import {
  type DeleteCrossAccountAttachmentCommandInput,
  type DeleteCrossAccountAttachmentCommandOutput,
  DeleteCrossAccountAttachmentCommand,
} from "./commands/DeleteCrossAccountAttachmentCommand";
import {
  type DeleteCustomRoutingAcceleratorCommandInput,
  type DeleteCustomRoutingAcceleratorCommandOutput,
  DeleteCustomRoutingAcceleratorCommand,
} from "./commands/DeleteCustomRoutingAcceleratorCommand";
import {
  type DeleteCustomRoutingEndpointGroupCommandInput,
  type DeleteCustomRoutingEndpointGroupCommandOutput,
  DeleteCustomRoutingEndpointGroupCommand,
} from "./commands/DeleteCustomRoutingEndpointGroupCommand";
import {
  type DeleteCustomRoutingListenerCommandInput,
  type DeleteCustomRoutingListenerCommandOutput,
  DeleteCustomRoutingListenerCommand,
} from "./commands/DeleteCustomRoutingListenerCommand";
import {
  type DeleteEndpointGroupCommandInput,
  type DeleteEndpointGroupCommandOutput,
  DeleteEndpointGroupCommand,
} from "./commands/DeleteEndpointGroupCommand";
import {
  type DeleteListenerCommandInput,
  type DeleteListenerCommandOutput,
  DeleteListenerCommand,
} from "./commands/DeleteListenerCommand";
import {
  type DenyCustomRoutingTrafficCommandInput,
  type DenyCustomRoutingTrafficCommandOutput,
  DenyCustomRoutingTrafficCommand,
} from "./commands/DenyCustomRoutingTrafficCommand";
import {
  type DeprovisionByoipCidrCommandInput,
  type DeprovisionByoipCidrCommandOutput,
  DeprovisionByoipCidrCommand,
} from "./commands/DeprovisionByoipCidrCommand";
import {
  type DescribeAcceleratorAttributesCommandInput,
  type DescribeAcceleratorAttributesCommandOutput,
  DescribeAcceleratorAttributesCommand,
} from "./commands/DescribeAcceleratorAttributesCommand";
import {
  type DescribeAcceleratorCommandInput,
  type DescribeAcceleratorCommandOutput,
  DescribeAcceleratorCommand,
} from "./commands/DescribeAcceleratorCommand";
import {
  type DescribeCrossAccountAttachmentCommandInput,
  type DescribeCrossAccountAttachmentCommandOutput,
  DescribeCrossAccountAttachmentCommand,
} from "./commands/DescribeCrossAccountAttachmentCommand";
import {
  type DescribeCustomRoutingAcceleratorAttributesCommandInput,
  type DescribeCustomRoutingAcceleratorAttributesCommandOutput,
  DescribeCustomRoutingAcceleratorAttributesCommand,
} from "./commands/DescribeCustomRoutingAcceleratorAttributesCommand";
import {
  type DescribeCustomRoutingAcceleratorCommandInput,
  type DescribeCustomRoutingAcceleratorCommandOutput,
  DescribeCustomRoutingAcceleratorCommand,
} from "./commands/DescribeCustomRoutingAcceleratorCommand";
import {
  type DescribeCustomRoutingEndpointGroupCommandInput,
  type DescribeCustomRoutingEndpointGroupCommandOutput,
  DescribeCustomRoutingEndpointGroupCommand,
} from "./commands/DescribeCustomRoutingEndpointGroupCommand";
import {
  type DescribeCustomRoutingListenerCommandInput,
  type DescribeCustomRoutingListenerCommandOutput,
  DescribeCustomRoutingListenerCommand,
} from "./commands/DescribeCustomRoutingListenerCommand";
import {
  type DescribeEndpointGroupCommandInput,
  type DescribeEndpointGroupCommandOutput,
  DescribeEndpointGroupCommand,
} from "./commands/DescribeEndpointGroupCommand";
import {
  type DescribeListenerCommandInput,
  type DescribeListenerCommandOutput,
  DescribeListenerCommand,
} from "./commands/DescribeListenerCommand";
import {
  type ListAcceleratorsCommandInput,
  type ListAcceleratorsCommandOutput,
  ListAcceleratorsCommand,
} from "./commands/ListAcceleratorsCommand";
import {
  type ListByoipCidrsCommandInput,
  type ListByoipCidrsCommandOutput,
  ListByoipCidrsCommand,
} from "./commands/ListByoipCidrsCommand";
import {
  type ListCrossAccountAttachmentsCommandInput,
  type ListCrossAccountAttachmentsCommandOutput,
  ListCrossAccountAttachmentsCommand,
} from "./commands/ListCrossAccountAttachmentsCommand";
import {
  type ListCrossAccountResourceAccountsCommandInput,
  type ListCrossAccountResourceAccountsCommandOutput,
  ListCrossAccountResourceAccountsCommand,
} from "./commands/ListCrossAccountResourceAccountsCommand";
import {
  type ListCrossAccountResourcesCommandInput,
  type ListCrossAccountResourcesCommandOutput,
  ListCrossAccountResourcesCommand,
} from "./commands/ListCrossAccountResourcesCommand";
import {
  type ListCustomRoutingAcceleratorsCommandInput,
  type ListCustomRoutingAcceleratorsCommandOutput,
  ListCustomRoutingAcceleratorsCommand,
} from "./commands/ListCustomRoutingAcceleratorsCommand";
import {
  type ListCustomRoutingEndpointGroupsCommandInput,
  type ListCustomRoutingEndpointGroupsCommandOutput,
  ListCustomRoutingEndpointGroupsCommand,
} from "./commands/ListCustomRoutingEndpointGroupsCommand";
import {
  type ListCustomRoutingListenersCommandInput,
  type ListCustomRoutingListenersCommandOutput,
  ListCustomRoutingListenersCommand,
} from "./commands/ListCustomRoutingListenersCommand";
import {
  type ListCustomRoutingPortMappingsByDestinationCommandInput,
  type ListCustomRoutingPortMappingsByDestinationCommandOutput,
  ListCustomRoutingPortMappingsByDestinationCommand,
} from "./commands/ListCustomRoutingPortMappingsByDestinationCommand";
import {
  type ListCustomRoutingPortMappingsCommandInput,
  type ListCustomRoutingPortMappingsCommandOutput,
  ListCustomRoutingPortMappingsCommand,
} from "./commands/ListCustomRoutingPortMappingsCommand";
import {
  type ListEndpointGroupsCommandInput,
  type ListEndpointGroupsCommandOutput,
  ListEndpointGroupsCommand,
} from "./commands/ListEndpointGroupsCommand";
import {
  type ListListenersCommandInput,
  type ListListenersCommandOutput,
  ListListenersCommand,
} from "./commands/ListListenersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ProvisionByoipCidrCommandInput,
  type ProvisionByoipCidrCommandOutput,
  ProvisionByoipCidrCommand,
} from "./commands/ProvisionByoipCidrCommand";
import {
  type RemoveCustomRoutingEndpointsCommandInput,
  type RemoveCustomRoutingEndpointsCommandOutput,
  RemoveCustomRoutingEndpointsCommand,
} from "./commands/RemoveCustomRoutingEndpointsCommand";
import {
  type RemoveEndpointsCommandInput,
  type RemoveEndpointsCommandOutput,
  RemoveEndpointsCommand,
} from "./commands/RemoveEndpointsCommand";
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
  type UpdateAcceleratorAttributesCommandInput,
  type UpdateAcceleratorAttributesCommandOutput,
  UpdateAcceleratorAttributesCommand,
} from "./commands/UpdateAcceleratorAttributesCommand";
import {
  type UpdateAcceleratorCommandInput,
  type UpdateAcceleratorCommandOutput,
  UpdateAcceleratorCommand,
} from "./commands/UpdateAcceleratorCommand";
import {
  type UpdateCrossAccountAttachmentCommandInput,
  type UpdateCrossAccountAttachmentCommandOutput,
  UpdateCrossAccountAttachmentCommand,
} from "./commands/UpdateCrossAccountAttachmentCommand";
import {
  type UpdateCustomRoutingAcceleratorAttributesCommandInput,
  type UpdateCustomRoutingAcceleratorAttributesCommandOutput,
  UpdateCustomRoutingAcceleratorAttributesCommand,
} from "./commands/UpdateCustomRoutingAcceleratorAttributesCommand";
import {
  type UpdateCustomRoutingAcceleratorCommandInput,
  type UpdateCustomRoutingAcceleratorCommandOutput,
  UpdateCustomRoutingAcceleratorCommand,
} from "./commands/UpdateCustomRoutingAcceleratorCommand";
import {
  type UpdateCustomRoutingListenerCommandInput,
  type UpdateCustomRoutingListenerCommandOutput,
  UpdateCustomRoutingListenerCommand,
} from "./commands/UpdateCustomRoutingListenerCommand";
import {
  type UpdateEndpointGroupCommandInput,
  type UpdateEndpointGroupCommandOutput,
  UpdateEndpointGroupCommand,
} from "./commands/UpdateEndpointGroupCommand";
import {
  type UpdateListenerCommandInput,
  type UpdateListenerCommandOutput,
  UpdateListenerCommand,
} from "./commands/UpdateListenerCommand";
import {
  type WithdrawByoipCidrCommandInput,
  type WithdrawByoipCidrCommandOutput,
  WithdrawByoipCidrCommand,
} from "./commands/WithdrawByoipCidrCommand";
import { GlobalAcceleratorClient } from "./GlobalAcceleratorClient";
import { paginateListAccelerators } from "./pagination/ListAcceleratorsPaginator";
import { paginateListByoipCidrs } from "./pagination/ListByoipCidrsPaginator";
import { paginateListCrossAccountAttachments } from "./pagination/ListCrossAccountAttachmentsPaginator";
import { paginateListCrossAccountResources } from "./pagination/ListCrossAccountResourcesPaginator";
import { paginateListCustomRoutingAccelerators } from "./pagination/ListCustomRoutingAcceleratorsPaginator";
import { paginateListCustomRoutingEndpointGroups } from "./pagination/ListCustomRoutingEndpointGroupsPaginator";
import { paginateListCustomRoutingListeners } from "./pagination/ListCustomRoutingListenersPaginator";
import {
  paginateListCustomRoutingPortMappingsByDestination,
} from "./pagination/ListCustomRoutingPortMappingsByDestinationPaginator";
import { paginateListCustomRoutingPortMappings } from "./pagination/ListCustomRoutingPortMappingsPaginator";
import { paginateListEndpointGroups } from "./pagination/ListEndpointGroupsPaginator";
import { paginateListListeners } from "./pagination/ListListenersPaginator";

const commands = {
  AddCustomRoutingEndpointsCommand,
  AddEndpointsCommand,
  AdvertiseByoipCidrCommand,
  AllowCustomRoutingTrafficCommand,
  CreateAcceleratorCommand,
  CreateCrossAccountAttachmentCommand,
  CreateCustomRoutingAcceleratorCommand,
  CreateCustomRoutingEndpointGroupCommand,
  CreateCustomRoutingListenerCommand,
  CreateEndpointGroupCommand,
  CreateListenerCommand,
  DeleteAcceleratorCommand,
  DeleteCrossAccountAttachmentCommand,
  DeleteCustomRoutingAcceleratorCommand,
  DeleteCustomRoutingEndpointGroupCommand,
  DeleteCustomRoutingListenerCommand,
  DeleteEndpointGroupCommand,
  DeleteListenerCommand,
  DenyCustomRoutingTrafficCommand,
  DeprovisionByoipCidrCommand,
  DescribeAcceleratorCommand,
  DescribeAcceleratorAttributesCommand,
  DescribeCrossAccountAttachmentCommand,
  DescribeCustomRoutingAcceleratorCommand,
  DescribeCustomRoutingAcceleratorAttributesCommand,
  DescribeCustomRoutingEndpointGroupCommand,
  DescribeCustomRoutingListenerCommand,
  DescribeEndpointGroupCommand,
  DescribeListenerCommand,
  ListAcceleratorsCommand,
  ListByoipCidrsCommand,
  ListCrossAccountAttachmentsCommand,
  ListCrossAccountResourceAccountsCommand,
  ListCrossAccountResourcesCommand,
  ListCustomRoutingAcceleratorsCommand,
  ListCustomRoutingEndpointGroupsCommand,
  ListCustomRoutingListenersCommand,
  ListCustomRoutingPortMappingsCommand,
  ListCustomRoutingPortMappingsByDestinationCommand,
  ListEndpointGroupsCommand,
  ListListenersCommand,
  ListTagsForResourceCommand,
  ProvisionByoipCidrCommand,
  RemoveCustomRoutingEndpointsCommand,
  RemoveEndpointsCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAcceleratorCommand,
  UpdateAcceleratorAttributesCommand,
  UpdateCrossAccountAttachmentCommand,
  UpdateCustomRoutingAcceleratorCommand,
  UpdateCustomRoutingAcceleratorAttributesCommand,
  UpdateCustomRoutingListenerCommand,
  UpdateEndpointGroupCommand,
  UpdateListenerCommand,
  WithdrawByoipCidrCommand,
};
const paginators = {
  paginateListAccelerators,
  paginateListByoipCidrs,
  paginateListCrossAccountAttachments,
  paginateListCrossAccountResources,
  paginateListCustomRoutingAccelerators,
  paginateListCustomRoutingEndpointGroups,
  paginateListCustomRoutingListeners,
  paginateListCustomRoutingPortMappings,
  paginateListCustomRoutingPortMappingsByDestination,
  paginateListEndpointGroups,
  paginateListListeners,
};

/**
 * @public
 */
export interface GlobalAcceleratorRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface GlobalAccelerator {
  /**
   * @see {@link AddCustomRoutingEndpointsCommand}
   */
  addCustomRoutingEndpoints(
    args: AddCustomRoutingEndpointsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<AddCustomRoutingEndpointsCommandOutput>;
  addCustomRoutingEndpoints(
    args: AddCustomRoutingEndpointsCommandInput,
    cb: (err: any, data?: AddCustomRoutingEndpointsCommandOutput) => void
  ): void;
  addCustomRoutingEndpoints(
    args: AddCustomRoutingEndpointsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: AddCustomRoutingEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link AddEndpointsCommand}
   */
  addEndpoints(
    args: AddEndpointsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<AddEndpointsCommandOutput>;
  addEndpoints(
    args: AddEndpointsCommandInput,
    cb: (err: any, data?: AddEndpointsCommandOutput) => void
  ): void;
  addEndpoints(
    args: AddEndpointsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: AddEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link AdvertiseByoipCidrCommand}
   */
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<AdvertiseByoipCidrCommandOutput>;
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    cb: (err: any, data?: AdvertiseByoipCidrCommandOutput) => void
  ): void;
  advertiseByoipCidr(
    args: AdvertiseByoipCidrCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: AdvertiseByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link AllowCustomRoutingTrafficCommand}
   */
  allowCustomRoutingTraffic(
    args: AllowCustomRoutingTrafficCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<AllowCustomRoutingTrafficCommandOutput>;
  allowCustomRoutingTraffic(
    args: AllowCustomRoutingTrafficCommandInput,
    cb: (err: any, data?: AllowCustomRoutingTrafficCommandOutput) => void
  ): void;
  allowCustomRoutingTraffic(
    args: AllowCustomRoutingTrafficCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: AllowCustomRoutingTrafficCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateAcceleratorCommand}
   */
  createAccelerator(
    args: CreateAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateAcceleratorCommandOutput>;
  createAccelerator(
    args: CreateAcceleratorCommandInput,
    cb: (err: any, data?: CreateAcceleratorCommandOutput) => void
  ): void;
  createAccelerator(
    args: CreateAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCrossAccountAttachmentCommand}
   */
  createCrossAccountAttachment(
    args: CreateCrossAccountAttachmentCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateCrossAccountAttachmentCommandOutput>;
  createCrossAccountAttachment(
    args: CreateCrossAccountAttachmentCommandInput,
    cb: (err: any, data?: CreateCrossAccountAttachmentCommandOutput) => void
  ): void;
  createCrossAccountAttachment(
    args: CreateCrossAccountAttachmentCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateCrossAccountAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomRoutingAcceleratorCommand}
   */
  createCustomRoutingAccelerator(
    args: CreateCustomRoutingAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateCustomRoutingAcceleratorCommandOutput>;
  createCustomRoutingAccelerator(
    args: CreateCustomRoutingAcceleratorCommandInput,
    cb: (err: any, data?: CreateCustomRoutingAcceleratorCommandOutput) => void
  ): void;
  createCustomRoutingAccelerator(
    args: CreateCustomRoutingAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateCustomRoutingAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomRoutingEndpointGroupCommand}
   */
  createCustomRoutingEndpointGroup(
    args: CreateCustomRoutingEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateCustomRoutingEndpointGroupCommandOutput>;
  createCustomRoutingEndpointGroup(
    args: CreateCustomRoutingEndpointGroupCommandInput,
    cb: (err: any, data?: CreateCustomRoutingEndpointGroupCommandOutput) => void
  ): void;
  createCustomRoutingEndpointGroup(
    args: CreateCustomRoutingEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateCustomRoutingEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateCustomRoutingListenerCommand}
   */
  createCustomRoutingListener(
    args: CreateCustomRoutingListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateCustomRoutingListenerCommandOutput>;
  createCustomRoutingListener(
    args: CreateCustomRoutingListenerCommandInput,
    cb: (err: any, data?: CreateCustomRoutingListenerCommandOutput) => void
  ): void;
  createCustomRoutingListener(
    args: CreateCustomRoutingListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateCustomRoutingListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEndpointGroupCommand}
   */
  createEndpointGroup(
    args: CreateEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateEndpointGroupCommandOutput>;
  createEndpointGroup(
    args: CreateEndpointGroupCommandInput,
    cb: (err: any, data?: CreateEndpointGroupCommandOutput) => void
  ): void;
  createEndpointGroup(
    args: CreateEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateListenerCommand}
   */
  createListener(
    args: CreateListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<CreateListenerCommandOutput>;
  createListener(
    args: CreateListenerCommandInput,
    cb: (err: any, data?: CreateListenerCommandOutput) => void
  ): void;
  createListener(
    args: CreateListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: CreateListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteAcceleratorCommand}
   */
  deleteAccelerator(
    args: DeleteAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteAcceleratorCommandOutput>;
  deleteAccelerator(
    args: DeleteAcceleratorCommandInput,
    cb: (err: any, data?: DeleteAcceleratorCommandOutput) => void
  ): void;
  deleteAccelerator(
    args: DeleteAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCrossAccountAttachmentCommand}
   */
  deleteCrossAccountAttachment(
    args: DeleteCrossAccountAttachmentCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteCrossAccountAttachmentCommandOutput>;
  deleteCrossAccountAttachment(
    args: DeleteCrossAccountAttachmentCommandInput,
    cb: (err: any, data?: DeleteCrossAccountAttachmentCommandOutput) => void
  ): void;
  deleteCrossAccountAttachment(
    args: DeleteCrossAccountAttachmentCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteCrossAccountAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomRoutingAcceleratorCommand}
   */
  deleteCustomRoutingAccelerator(
    args: DeleteCustomRoutingAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteCustomRoutingAcceleratorCommandOutput>;
  deleteCustomRoutingAccelerator(
    args: DeleteCustomRoutingAcceleratorCommandInput,
    cb: (err: any, data?: DeleteCustomRoutingAcceleratorCommandOutput) => void
  ): void;
  deleteCustomRoutingAccelerator(
    args: DeleteCustomRoutingAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteCustomRoutingAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomRoutingEndpointGroupCommand}
   */
  deleteCustomRoutingEndpointGroup(
    args: DeleteCustomRoutingEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteCustomRoutingEndpointGroupCommandOutput>;
  deleteCustomRoutingEndpointGroup(
    args: DeleteCustomRoutingEndpointGroupCommandInput,
    cb: (err: any, data?: DeleteCustomRoutingEndpointGroupCommandOutput) => void
  ): void;
  deleteCustomRoutingEndpointGroup(
    args: DeleteCustomRoutingEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteCustomRoutingEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteCustomRoutingListenerCommand}
   */
  deleteCustomRoutingListener(
    args: DeleteCustomRoutingListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteCustomRoutingListenerCommandOutput>;
  deleteCustomRoutingListener(
    args: DeleteCustomRoutingListenerCommandInput,
    cb: (err: any, data?: DeleteCustomRoutingListenerCommandOutput) => void
  ): void;
  deleteCustomRoutingListener(
    args: DeleteCustomRoutingListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteCustomRoutingListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEndpointGroupCommand}
   */
  deleteEndpointGroup(
    args: DeleteEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteEndpointGroupCommandOutput>;
  deleteEndpointGroup(
    args: DeleteEndpointGroupCommandInput,
    cb: (err: any, data?: DeleteEndpointGroupCommandOutput) => void
  ): void;
  deleteEndpointGroup(
    args: DeleteEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteListenerCommand}
   */
  deleteListener(
    args: DeleteListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeleteListenerCommandOutput>;
  deleteListener(
    args: DeleteListenerCommandInput,
    cb: (err: any, data?: DeleteListenerCommandOutput) => void
  ): void;
  deleteListener(
    args: DeleteListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeleteListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link DenyCustomRoutingTrafficCommand}
   */
  denyCustomRoutingTraffic(
    args: DenyCustomRoutingTrafficCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DenyCustomRoutingTrafficCommandOutput>;
  denyCustomRoutingTraffic(
    args: DenyCustomRoutingTrafficCommandInput,
    cb: (err: any, data?: DenyCustomRoutingTrafficCommandOutput) => void
  ): void;
  denyCustomRoutingTraffic(
    args: DenyCustomRoutingTrafficCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DenyCustomRoutingTrafficCommandOutput) => void
  ): void;

  /**
   * @see {@link DeprovisionByoipCidrCommand}
   */
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DeprovisionByoipCidrCommandOutput>;
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    cb: (err: any, data?: DeprovisionByoipCidrCommandOutput) => void
  ): void;
  deprovisionByoipCidr(
    args: DeprovisionByoipCidrCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DeprovisionByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcceleratorCommand}
   */
  describeAccelerator(
    args: DescribeAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeAcceleratorCommandOutput>;
  describeAccelerator(
    args: DescribeAcceleratorCommandInput,
    cb: (err: any, data?: DescribeAcceleratorCommandOutput) => void
  ): void;
  describeAccelerator(
    args: DescribeAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeAcceleratorAttributesCommand}
   */
  describeAcceleratorAttributes(
    args: DescribeAcceleratorAttributesCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeAcceleratorAttributesCommandOutput>;
  describeAcceleratorAttributes(
    args: DescribeAcceleratorAttributesCommandInput,
    cb: (err: any, data?: DescribeAcceleratorAttributesCommandOutput) => void
  ): void;
  describeAcceleratorAttributes(
    args: DescribeAcceleratorAttributesCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeAcceleratorAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCrossAccountAttachmentCommand}
   */
  describeCrossAccountAttachment(
    args: DescribeCrossAccountAttachmentCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeCrossAccountAttachmentCommandOutput>;
  describeCrossAccountAttachment(
    args: DescribeCrossAccountAttachmentCommandInput,
    cb: (err: any, data?: DescribeCrossAccountAttachmentCommandOutput) => void
  ): void;
  describeCrossAccountAttachment(
    args: DescribeCrossAccountAttachmentCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeCrossAccountAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomRoutingAcceleratorCommand}
   */
  describeCustomRoutingAccelerator(
    args: DescribeCustomRoutingAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeCustomRoutingAcceleratorCommandOutput>;
  describeCustomRoutingAccelerator(
    args: DescribeCustomRoutingAcceleratorCommandInput,
    cb: (err: any, data?: DescribeCustomRoutingAcceleratorCommandOutput) => void
  ): void;
  describeCustomRoutingAccelerator(
    args: DescribeCustomRoutingAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeCustomRoutingAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomRoutingAcceleratorAttributesCommand}
   */
  describeCustomRoutingAcceleratorAttributes(
    args: DescribeCustomRoutingAcceleratorAttributesCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeCustomRoutingAcceleratorAttributesCommandOutput>;
  describeCustomRoutingAcceleratorAttributes(
    args: DescribeCustomRoutingAcceleratorAttributesCommandInput,
    cb: (err: any, data?: DescribeCustomRoutingAcceleratorAttributesCommandOutput) => void
  ): void;
  describeCustomRoutingAcceleratorAttributes(
    args: DescribeCustomRoutingAcceleratorAttributesCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeCustomRoutingAcceleratorAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomRoutingEndpointGroupCommand}
   */
  describeCustomRoutingEndpointGroup(
    args: DescribeCustomRoutingEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeCustomRoutingEndpointGroupCommandOutput>;
  describeCustomRoutingEndpointGroup(
    args: DescribeCustomRoutingEndpointGroupCommandInput,
    cb: (err: any, data?: DescribeCustomRoutingEndpointGroupCommandOutput) => void
  ): void;
  describeCustomRoutingEndpointGroup(
    args: DescribeCustomRoutingEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeCustomRoutingEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeCustomRoutingListenerCommand}
   */
  describeCustomRoutingListener(
    args: DescribeCustomRoutingListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeCustomRoutingListenerCommandOutput>;
  describeCustomRoutingListener(
    args: DescribeCustomRoutingListenerCommandInput,
    cb: (err: any, data?: DescribeCustomRoutingListenerCommandOutput) => void
  ): void;
  describeCustomRoutingListener(
    args: DescribeCustomRoutingListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeCustomRoutingListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEndpointGroupCommand}
   */
  describeEndpointGroup(
    args: DescribeEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeEndpointGroupCommandOutput>;
  describeEndpointGroup(
    args: DescribeEndpointGroupCommandInput,
    cb: (err: any, data?: DescribeEndpointGroupCommandOutput) => void
  ): void;
  describeEndpointGroup(
    args: DescribeEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeListenerCommand}
   */
  describeListener(
    args: DescribeListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<DescribeListenerCommandOutput>;
  describeListener(
    args: DescribeListenerCommandInput,
    cb: (err: any, data?: DescribeListenerCommandOutput) => void
  ): void;
  describeListener(
    args: DescribeListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: DescribeListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcceleratorsCommand}
   */
  listAccelerators(): Promise<ListAcceleratorsCommandOutput>;
  listAccelerators(
    args: ListAcceleratorsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListAcceleratorsCommandOutput>;
  listAccelerators(
    args: ListAcceleratorsCommandInput,
    cb: (err: any, data?: ListAcceleratorsCommandOutput) => void
  ): void;
  listAccelerators(
    args: ListAcceleratorsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListAcceleratorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListByoipCidrsCommand}
   */
  listByoipCidrs(): Promise<ListByoipCidrsCommandOutput>;
  listByoipCidrs(
    args: ListByoipCidrsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListByoipCidrsCommandOutput>;
  listByoipCidrs(
    args: ListByoipCidrsCommandInput,
    cb: (err: any, data?: ListByoipCidrsCommandOutput) => void
  ): void;
  listByoipCidrs(
    args: ListByoipCidrsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListByoipCidrsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCrossAccountAttachmentsCommand}
   */
  listCrossAccountAttachments(): Promise<ListCrossAccountAttachmentsCommandOutput>;
  listCrossAccountAttachments(
    args: ListCrossAccountAttachmentsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCrossAccountAttachmentsCommandOutput>;
  listCrossAccountAttachments(
    args: ListCrossAccountAttachmentsCommandInput,
    cb: (err: any, data?: ListCrossAccountAttachmentsCommandOutput) => void
  ): void;
  listCrossAccountAttachments(
    args: ListCrossAccountAttachmentsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCrossAccountAttachmentsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCrossAccountResourceAccountsCommand}
   */
  listCrossAccountResourceAccounts(): Promise<ListCrossAccountResourceAccountsCommandOutput>;
  listCrossAccountResourceAccounts(
    args: ListCrossAccountResourceAccountsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCrossAccountResourceAccountsCommandOutput>;
  listCrossAccountResourceAccounts(
    args: ListCrossAccountResourceAccountsCommandInput,
    cb: (err: any, data?: ListCrossAccountResourceAccountsCommandOutput) => void
  ): void;
  listCrossAccountResourceAccounts(
    args: ListCrossAccountResourceAccountsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCrossAccountResourceAccountsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCrossAccountResourcesCommand}
   */
  listCrossAccountResources(
    args: ListCrossAccountResourcesCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCrossAccountResourcesCommandOutput>;
  listCrossAccountResources(
    args: ListCrossAccountResourcesCommandInput,
    cb: (err: any, data?: ListCrossAccountResourcesCommandOutput) => void
  ): void;
  listCrossAccountResources(
    args: ListCrossAccountResourcesCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCrossAccountResourcesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomRoutingAcceleratorsCommand}
   */
  listCustomRoutingAccelerators(): Promise<ListCustomRoutingAcceleratorsCommandOutput>;
  listCustomRoutingAccelerators(
    args: ListCustomRoutingAcceleratorsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCustomRoutingAcceleratorsCommandOutput>;
  listCustomRoutingAccelerators(
    args: ListCustomRoutingAcceleratorsCommandInput,
    cb: (err: any, data?: ListCustomRoutingAcceleratorsCommandOutput) => void
  ): void;
  listCustomRoutingAccelerators(
    args: ListCustomRoutingAcceleratorsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCustomRoutingAcceleratorsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomRoutingEndpointGroupsCommand}
   */
  listCustomRoutingEndpointGroups(
    args: ListCustomRoutingEndpointGroupsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCustomRoutingEndpointGroupsCommandOutput>;
  listCustomRoutingEndpointGroups(
    args: ListCustomRoutingEndpointGroupsCommandInput,
    cb: (err: any, data?: ListCustomRoutingEndpointGroupsCommandOutput) => void
  ): void;
  listCustomRoutingEndpointGroups(
    args: ListCustomRoutingEndpointGroupsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCustomRoutingEndpointGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomRoutingListenersCommand}
   */
  listCustomRoutingListeners(
    args: ListCustomRoutingListenersCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCustomRoutingListenersCommandOutput>;
  listCustomRoutingListeners(
    args: ListCustomRoutingListenersCommandInput,
    cb: (err: any, data?: ListCustomRoutingListenersCommandOutput) => void
  ): void;
  listCustomRoutingListeners(
    args: ListCustomRoutingListenersCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCustomRoutingListenersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomRoutingPortMappingsCommand}
   */
  listCustomRoutingPortMappings(
    args: ListCustomRoutingPortMappingsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCustomRoutingPortMappingsCommandOutput>;
  listCustomRoutingPortMappings(
    args: ListCustomRoutingPortMappingsCommandInput,
    cb: (err: any, data?: ListCustomRoutingPortMappingsCommandOutput) => void
  ): void;
  listCustomRoutingPortMappings(
    args: ListCustomRoutingPortMappingsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCustomRoutingPortMappingsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListCustomRoutingPortMappingsByDestinationCommand}
   */
  listCustomRoutingPortMappingsByDestination(
    args: ListCustomRoutingPortMappingsByDestinationCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListCustomRoutingPortMappingsByDestinationCommandOutput>;
  listCustomRoutingPortMappingsByDestination(
    args: ListCustomRoutingPortMappingsByDestinationCommandInput,
    cb: (err: any, data?: ListCustomRoutingPortMappingsByDestinationCommandOutput) => void
  ): void;
  listCustomRoutingPortMappingsByDestination(
    args: ListCustomRoutingPortMappingsByDestinationCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListCustomRoutingPortMappingsByDestinationCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEndpointGroupsCommand}
   */
  listEndpointGroups(
    args: ListEndpointGroupsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListEndpointGroupsCommandOutput>;
  listEndpointGroups(
    args: ListEndpointGroupsCommandInput,
    cb: (err: any, data?: ListEndpointGroupsCommandOutput) => void
  ): void;
  listEndpointGroups(
    args: ListEndpointGroupsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListEndpointGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListListenersCommand}
   */
  listListeners(
    args: ListListenersCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListListenersCommandOutput>;
  listListeners(
    args: ListListenersCommandInput,
    cb: (err: any, data?: ListListenersCommandOutput) => void
  ): void;
  listListeners(
    args: ListListenersCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListListenersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ProvisionByoipCidrCommand}
   */
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<ProvisionByoipCidrCommandOutput>;
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    cb: (err: any, data?: ProvisionByoipCidrCommandOutput) => void
  ): void;
  provisionByoipCidr(
    args: ProvisionByoipCidrCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: ProvisionByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveCustomRoutingEndpointsCommand}
   */
  removeCustomRoutingEndpoints(
    args: RemoveCustomRoutingEndpointsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<RemoveCustomRoutingEndpointsCommandOutput>;
  removeCustomRoutingEndpoints(
    args: RemoveCustomRoutingEndpointsCommandInput,
    cb: (err: any, data?: RemoveCustomRoutingEndpointsCommandOutput) => void
  ): void;
  removeCustomRoutingEndpoints(
    args: RemoveCustomRoutingEndpointsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: RemoveCustomRoutingEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link RemoveEndpointsCommand}
   */
  removeEndpoints(
    args: RemoveEndpointsCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<RemoveEndpointsCommandOutput>;
  removeEndpoints(
    args: RemoveEndpointsCommandInput,
    cb: (err: any, data?: RemoveEndpointsCommandOutput) => void
  ): void;
  removeEndpoints(
    args: RemoveEndpointsCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: RemoveEndpointsCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAcceleratorCommand}
   */
  updateAccelerator(
    args: UpdateAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateAcceleratorCommandOutput>;
  updateAccelerator(
    args: UpdateAcceleratorCommandInput,
    cb: (err: any, data?: UpdateAcceleratorCommandOutput) => void
  ): void;
  updateAccelerator(
    args: UpdateAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAcceleratorAttributesCommand}
   */
  updateAcceleratorAttributes(
    args: UpdateAcceleratorAttributesCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateAcceleratorAttributesCommandOutput>;
  updateAcceleratorAttributes(
    args: UpdateAcceleratorAttributesCommandInput,
    cb: (err: any, data?: UpdateAcceleratorAttributesCommandOutput) => void
  ): void;
  updateAcceleratorAttributes(
    args: UpdateAcceleratorAttributesCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateAcceleratorAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCrossAccountAttachmentCommand}
   */
  updateCrossAccountAttachment(
    args: UpdateCrossAccountAttachmentCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateCrossAccountAttachmentCommandOutput>;
  updateCrossAccountAttachment(
    args: UpdateCrossAccountAttachmentCommandInput,
    cb: (err: any, data?: UpdateCrossAccountAttachmentCommandOutput) => void
  ): void;
  updateCrossAccountAttachment(
    args: UpdateCrossAccountAttachmentCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateCrossAccountAttachmentCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomRoutingAcceleratorCommand}
   */
  updateCustomRoutingAccelerator(
    args: UpdateCustomRoutingAcceleratorCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateCustomRoutingAcceleratorCommandOutput>;
  updateCustomRoutingAccelerator(
    args: UpdateCustomRoutingAcceleratorCommandInput,
    cb: (err: any, data?: UpdateCustomRoutingAcceleratorCommandOutput) => void
  ): void;
  updateCustomRoutingAccelerator(
    args: UpdateCustomRoutingAcceleratorCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateCustomRoutingAcceleratorCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomRoutingAcceleratorAttributesCommand}
   */
  updateCustomRoutingAcceleratorAttributes(
    args: UpdateCustomRoutingAcceleratorAttributesCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateCustomRoutingAcceleratorAttributesCommandOutput>;
  updateCustomRoutingAcceleratorAttributes(
    args: UpdateCustomRoutingAcceleratorAttributesCommandInput,
    cb: (err: any, data?: UpdateCustomRoutingAcceleratorAttributesCommandOutput) => void
  ): void;
  updateCustomRoutingAcceleratorAttributes(
    args: UpdateCustomRoutingAcceleratorAttributesCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateCustomRoutingAcceleratorAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateCustomRoutingListenerCommand}
   */
  updateCustomRoutingListener(
    args: UpdateCustomRoutingListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateCustomRoutingListenerCommandOutput>;
  updateCustomRoutingListener(
    args: UpdateCustomRoutingListenerCommandInput,
    cb: (err: any, data?: UpdateCustomRoutingListenerCommandOutput) => void
  ): void;
  updateCustomRoutingListener(
    args: UpdateCustomRoutingListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateCustomRoutingListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEndpointGroupCommand}
   */
  updateEndpointGroup(
    args: UpdateEndpointGroupCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateEndpointGroupCommandOutput>;
  updateEndpointGroup(
    args: UpdateEndpointGroupCommandInput,
    cb: (err: any, data?: UpdateEndpointGroupCommandOutput) => void
  ): void;
  updateEndpointGroup(
    args: UpdateEndpointGroupCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateListenerCommand}
   */
  updateListener(
    args: UpdateListenerCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<UpdateListenerCommandOutput>;
  updateListener(
    args: UpdateListenerCommandInput,
    cb: (err: any, data?: UpdateListenerCommandOutput) => void
  ): void;
  updateListener(
    args: UpdateListenerCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: UpdateListenerCommandOutput) => void
  ): void;

  /**
   * @see {@link WithdrawByoipCidrCommand}
   */
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    options?: GlobalAcceleratorRequestOptions
  ): Promise<WithdrawByoipCidrCommandOutput>;
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    cb: (err: any, data?: WithdrawByoipCidrCommandOutput) => void
  ): void;
  withdrawByoipCidr(
    args: WithdrawByoipCidrCommandInput,
    options: GlobalAcceleratorRequestOptions,
    cb: (err: any, data?: WithdrawByoipCidrCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAcceleratorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAcceleratorsCommandOutput}.
   */
  paginateListAccelerators(
    args?: ListAcceleratorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAcceleratorsCommandOutput, NonNullable<ListAcceleratorsCommandOutput["Accelerators"]>[number]>;

  /**
   * @see {@link ListByoipCidrsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListByoipCidrsCommandOutput}.
   */
  paginateListByoipCidrs(
    args?: ListByoipCidrsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListByoipCidrsCommandOutput, NonNullable<ListByoipCidrsCommandOutput["ByoipCidrs"]>[number]>;

  /**
   * @see {@link ListCrossAccountAttachmentsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCrossAccountAttachmentsCommandOutput}.
   */
  paginateListCrossAccountAttachments(
    args?: ListCrossAccountAttachmentsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCrossAccountAttachmentsCommandOutput, NonNullable<ListCrossAccountAttachmentsCommandOutput["CrossAccountAttachments"]>[number]>;

  /**
   * @see {@link ListCrossAccountResourcesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCrossAccountResourcesCommandOutput}.
   */
  paginateListCrossAccountResources(
    args: ListCrossAccountResourcesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCrossAccountResourcesCommandOutput, NonNullable<ListCrossAccountResourcesCommandOutput["CrossAccountResources"]>[number]>;

  /**
   * @see {@link ListCustomRoutingAcceleratorsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomRoutingAcceleratorsCommandOutput}.
   */
  paginateListCustomRoutingAccelerators(
    args?: ListCustomRoutingAcceleratorsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomRoutingAcceleratorsCommandOutput, NonNullable<ListCustomRoutingAcceleratorsCommandOutput["Accelerators"]>[number]>;

  /**
   * @see {@link ListCustomRoutingEndpointGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomRoutingEndpointGroupsCommandOutput}.
   */
  paginateListCustomRoutingEndpointGroups(
    args: ListCustomRoutingEndpointGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomRoutingEndpointGroupsCommandOutput, NonNullable<ListCustomRoutingEndpointGroupsCommandOutput["EndpointGroups"]>[number]>;

  /**
   * @see {@link ListCustomRoutingListenersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomRoutingListenersCommandOutput}.
   */
  paginateListCustomRoutingListeners(
    args: ListCustomRoutingListenersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomRoutingListenersCommandOutput, NonNullable<ListCustomRoutingListenersCommandOutput["Listeners"]>[number]>;

  /**
   * @see {@link ListCustomRoutingPortMappingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomRoutingPortMappingsCommandOutput}.
   */
  paginateListCustomRoutingPortMappings(
    args: ListCustomRoutingPortMappingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomRoutingPortMappingsCommandOutput, NonNullable<ListCustomRoutingPortMappingsCommandOutput["PortMappings"]>[number]>;

  /**
   * @see {@link ListCustomRoutingPortMappingsByDestinationCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListCustomRoutingPortMappingsByDestinationCommandOutput}.
   */
  paginateListCustomRoutingPortMappingsByDestination(
    args: ListCustomRoutingPortMappingsByDestinationCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListCustomRoutingPortMappingsByDestinationCommandOutput, NonNullable<ListCustomRoutingPortMappingsByDestinationCommandOutput["DestinationPortMappings"]>[number]>;

  /**
   * @see {@link ListEndpointGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEndpointGroupsCommandOutput}.
   */
  paginateListEndpointGroups(
    args: ListEndpointGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEndpointGroupsCommandOutput, NonNullable<ListEndpointGroupsCommandOutput["EndpointGroups"]>[number]>;

  /**
   * @see {@link ListListenersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListListenersCommandOutput}.
   */
  paginateListListeners(
    args: ListListenersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListListenersCommandOutput, NonNullable<ListListenersCommandOutput["Listeners"]>[number]>;
}

/**
 * Global Accelerator
 *
 * This is the *Global Accelerator API Reference*. This guide is for developers who need detailed information about Global Accelerator API
 * actions, data types, and errors. For more information about Global Accelerator features, see the [Global Accelerator Developer
 * Guide](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html).
 *
 * Global Accelerator is a service in which you create *accelerators* to improve the performance of your applications for local and global
 * users. Depending on the type of accelerator you choose, you can gain additional benefits.
 *
 * - By using a standard accelerator, you can improve availability of your internet applications that are used by a global audience. With
 *   a standard accelerator, Global Accelerator directs traffic to optimal endpoints over the Amazon Web Services global network.
 * - For other scenarios, you might choose a custom routing accelerator. With a custom routing accelerator, you can use application logic
 *   to directly map one or more users to a specific endpoint among many endpoints.
 *
 * > **Important:** Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must
 * > specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify
 * > `--region us-west-2` on Amazon Web Services CLI commands.
 *
 * By default, Global Accelerator provides you with static IP addresses that you associate with your accelerator. The static IP addresses
 * are anycast from the Amazon Web Services edge network. For IPv4, Global Accelerator provides two static IPv4 addresses. For dual-stack,
 * Global Accelerator provides a total of four addresses: two static IPv4 addresses and two static IPv6 addresses. With a standard
 * accelerator for IPv4, instead of using the addresses that Global Accelerator provides, you can configure these entry points to be IPv4
 * addresses from your own IP address ranges that you bring to Global Accelerator (BYOIP).
 *
 * For a standard accelerator, it distributes incoming application traffic across multiple endpoint resources in multiple Amazon Web
 * Services Regions , which increases the availability of your applications. Endpoints for standard accelerators can be Network Load
 * Balancers, Application Load Balancers, Amazon EC2 instances, or Elastic IP addresses that are located in one Amazon Web Services Region
 * or multiple Amazon Web Services Regions. For custom routing accelerators, you map traffic that arrives to the static IP addresses to
 * specific Amazon EC2 servers in endpoints that are virtual private cloud (VPC) subnets.
 *
 * > **Important:** The static IP addresses remain assigned to your accelerator for as long as it exists, even if you disable the
 * > accelerator and it no longer accepts or routes traffic. However, when you *delete* an accelerator, you lose the static IP addresses
 * > that are assigned to it, so you can no longer route traffic by using them. You can use IAM policies like tag-based permissions with
 * > Global Accelerator to limit the users who have permissions to delete an accelerator. For more information, see [Tag-based
 * > policies](https://docs.aws.amazon.com/global-accelerator/latest/dg/access-control-manage-access-tag-policies.html).
 *
 * For standard accelerators, Global Accelerator uses the Amazon Web Services global network to route traffic to the optimal regional
 * endpoint based on health, client location, and policies that you configure. The service reacts instantly to changes in health or
 * configuration to ensure that internet traffic from clients is always directed to healthy endpoints.
 *
 * For more information about understanding and using Global Accelerator, see the [Global Accelerator Developer
 * Guide](https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html).
 *
 * @public
 */
export class GlobalAccelerator extends GlobalAcceleratorClient implements GlobalAccelerator {}
createAggregatedClient(commands, GlobalAccelerator, { paginators });
