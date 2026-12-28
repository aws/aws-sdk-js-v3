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
  type CancelContactCommandInput,
  type CancelContactCommandOutput,
  CancelContactCommand,
} from "./commands/CancelContactCommand";
import {
  type CreateConfigCommandInput,
  type CreateConfigCommandOutput,
  CreateConfigCommand,
} from "./commands/CreateConfigCommand";
import {
  type CreateDataflowEndpointGroupCommandInput,
  type CreateDataflowEndpointGroupCommandOutput,
  CreateDataflowEndpointGroupCommand,
} from "./commands/CreateDataflowEndpointGroupCommand";
import {
  type CreateDataflowEndpointGroupV2CommandInput,
  type CreateDataflowEndpointGroupV2CommandOutput,
  CreateDataflowEndpointGroupV2Command,
} from "./commands/CreateDataflowEndpointGroupV2Command";
import {
  type CreateEphemerisCommandInput,
  type CreateEphemerisCommandOutput,
  CreateEphemerisCommand,
} from "./commands/CreateEphemerisCommand";
import {
  type CreateMissionProfileCommandInput,
  type CreateMissionProfileCommandOutput,
  CreateMissionProfileCommand,
} from "./commands/CreateMissionProfileCommand";
import {
  type DeleteConfigCommandInput,
  type DeleteConfigCommandOutput,
  DeleteConfigCommand,
} from "./commands/DeleteConfigCommand";
import {
  type DeleteDataflowEndpointGroupCommandInput,
  type DeleteDataflowEndpointGroupCommandOutput,
  DeleteDataflowEndpointGroupCommand,
} from "./commands/DeleteDataflowEndpointGroupCommand";
import {
  type DeleteEphemerisCommandInput,
  type DeleteEphemerisCommandOutput,
  DeleteEphemerisCommand,
} from "./commands/DeleteEphemerisCommand";
import {
  type DeleteMissionProfileCommandInput,
  type DeleteMissionProfileCommandOutput,
  DeleteMissionProfileCommand,
} from "./commands/DeleteMissionProfileCommand";
import {
  type DescribeContactCommandInput,
  type DescribeContactCommandOutput,
  DescribeContactCommand,
} from "./commands/DescribeContactCommand";
import {
  type DescribeContactVersionCommandInput,
  type DescribeContactVersionCommandOutput,
  DescribeContactVersionCommand,
} from "./commands/DescribeContactVersionCommand";
import {
  type DescribeEphemerisCommandInput,
  type DescribeEphemerisCommandOutput,
  DescribeEphemerisCommand,
} from "./commands/DescribeEphemerisCommand";
import {
  type GetAgentConfigurationCommandInput,
  type GetAgentConfigurationCommandOutput,
  GetAgentConfigurationCommand,
} from "./commands/GetAgentConfigurationCommand";
import {
  type GetAgentTaskResponseUrlCommandInput,
  type GetAgentTaskResponseUrlCommandOutput,
  GetAgentTaskResponseUrlCommand,
} from "./commands/GetAgentTaskResponseUrlCommand";
import { type GetConfigCommandInput, type GetConfigCommandOutput, GetConfigCommand } from "./commands/GetConfigCommand";
import {
  type GetDataflowEndpointGroupCommandInput,
  type GetDataflowEndpointGroupCommandOutput,
  GetDataflowEndpointGroupCommand,
} from "./commands/GetDataflowEndpointGroupCommand";
import {
  type GetMinuteUsageCommandInput,
  type GetMinuteUsageCommandOutput,
  GetMinuteUsageCommand,
} from "./commands/GetMinuteUsageCommand";
import {
  type GetMissionProfileCommandInput,
  type GetMissionProfileCommandOutput,
  GetMissionProfileCommand,
} from "./commands/GetMissionProfileCommand";
import {
  type GetSatelliteCommandInput,
  type GetSatelliteCommandOutput,
  GetSatelliteCommand,
} from "./commands/GetSatelliteCommand";
import {
  type ListAntennasCommandInput,
  type ListAntennasCommandOutput,
  ListAntennasCommand,
} from "./commands/ListAntennasCommand";
import {
  type ListConfigsCommandInput,
  type ListConfigsCommandOutput,
  ListConfigsCommand,
} from "./commands/ListConfigsCommand";
import {
  type ListContactsCommandInput,
  type ListContactsCommandOutput,
  ListContactsCommand,
} from "./commands/ListContactsCommand";
import {
  type ListContactVersionsCommandInput,
  type ListContactVersionsCommandOutput,
  ListContactVersionsCommand,
} from "./commands/ListContactVersionsCommand";
import {
  type ListDataflowEndpointGroupsCommandInput,
  type ListDataflowEndpointGroupsCommandOutput,
  ListDataflowEndpointGroupsCommand,
} from "./commands/ListDataflowEndpointGroupsCommand";
import {
  type ListEphemeridesCommandInput,
  type ListEphemeridesCommandOutput,
  ListEphemeridesCommand,
} from "./commands/ListEphemeridesCommand";
import {
  type ListGroundStationReservationsCommandInput,
  type ListGroundStationReservationsCommandOutput,
  ListGroundStationReservationsCommand,
} from "./commands/ListGroundStationReservationsCommand";
import {
  type ListGroundStationsCommandInput,
  type ListGroundStationsCommandOutput,
  ListGroundStationsCommand,
} from "./commands/ListGroundStationsCommand";
import {
  type ListMissionProfilesCommandInput,
  type ListMissionProfilesCommandOutput,
  ListMissionProfilesCommand,
} from "./commands/ListMissionProfilesCommand";
import {
  type ListSatellitesCommandInput,
  type ListSatellitesCommandOutput,
  ListSatellitesCommand,
} from "./commands/ListSatellitesCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type RegisterAgentCommandInput,
  type RegisterAgentCommandOutput,
  RegisterAgentCommand,
} from "./commands/RegisterAgentCommand";
import {
  type ReserveContactCommandInput,
  type ReserveContactCommandOutput,
  ReserveContactCommand,
} from "./commands/ReserveContactCommand";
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
  type UpdateAgentStatusCommandInput,
  type UpdateAgentStatusCommandOutput,
  UpdateAgentStatusCommand,
} from "./commands/UpdateAgentStatusCommand";
import {
  type UpdateConfigCommandInput,
  type UpdateConfigCommandOutput,
  UpdateConfigCommand,
} from "./commands/UpdateConfigCommand";
import {
  type UpdateContactCommandInput,
  type UpdateContactCommandOutput,
  UpdateContactCommand,
} from "./commands/UpdateContactCommand";
import {
  type UpdateEphemerisCommandInput,
  type UpdateEphemerisCommandOutput,
  UpdateEphemerisCommand,
} from "./commands/UpdateEphemerisCommand";
import {
  type UpdateMissionProfileCommandInput,
  type UpdateMissionProfileCommandOutput,
  UpdateMissionProfileCommand,
} from "./commands/UpdateMissionProfileCommand";
import { GroundStationClient } from "./GroundStationClient";
import type { GroundStationServiceException } from "./models/GroundStationServiceException";
import { paginateListAntennas } from "./pagination/ListAntennasPaginator";
import { paginateListConfigs } from "./pagination/ListConfigsPaginator";
import { paginateListContacts } from "./pagination/ListContactsPaginator";
import { paginateListContactVersions } from "./pagination/ListContactVersionsPaginator";
import { paginateListDataflowEndpointGroups } from "./pagination/ListDataflowEndpointGroupsPaginator";
import { paginateListEphemerides } from "./pagination/ListEphemeridesPaginator";
import { paginateListGroundStationReservations } from "./pagination/ListGroundStationReservationsPaginator";
import { paginateListGroundStations } from "./pagination/ListGroundStationsPaginator";
import { paginateListMissionProfiles } from "./pagination/ListMissionProfilesPaginator";
import { paginateListSatellites } from "./pagination/ListSatellitesPaginator";
import { waitUntilContactScheduled } from "./waiters/waitForContactScheduled";
import { waitUntilContactUpdated } from "./waiters/waitForContactUpdated";

const commands = {
  CancelContactCommand,
  CreateConfigCommand,
  CreateDataflowEndpointGroupCommand,
  CreateDataflowEndpointGroupV2Command,
  CreateEphemerisCommand,
  CreateMissionProfileCommand,
  DeleteConfigCommand,
  DeleteDataflowEndpointGroupCommand,
  DeleteEphemerisCommand,
  DeleteMissionProfileCommand,
  DescribeContactCommand,
  DescribeContactVersionCommand,
  DescribeEphemerisCommand,
  GetAgentConfigurationCommand,
  GetAgentTaskResponseUrlCommand,
  GetConfigCommand,
  GetDataflowEndpointGroupCommand,
  GetMinuteUsageCommand,
  GetMissionProfileCommand,
  GetSatelliteCommand,
  ListAntennasCommand,
  ListConfigsCommand,
  ListContactsCommand,
  ListContactVersionsCommand,
  ListDataflowEndpointGroupsCommand,
  ListEphemeridesCommand,
  ListGroundStationReservationsCommand,
  ListGroundStationsCommand,
  ListMissionProfilesCommand,
  ListSatellitesCommand,
  ListTagsForResourceCommand,
  RegisterAgentCommand,
  ReserveContactCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAgentStatusCommand,
  UpdateConfigCommand,
  UpdateContactCommand,
  UpdateEphemerisCommand,
  UpdateMissionProfileCommand,
};
const paginators = {
  paginateListAntennas,
  paginateListConfigs,
  paginateListContacts,
  paginateListContactVersions,
  paginateListDataflowEndpointGroups,
  paginateListEphemerides,
  paginateListGroundStationReservations,
  paginateListGroundStations,
  paginateListMissionProfiles,
  paginateListSatellites,
};
const waiters = {
  waitUntilContactScheduled,
  waitUntilContactUpdated,
};

/**
 * @public
 */
export interface GroundStationRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface GroundStation {
  /**
   * @see {@link CancelContactCommand}
   */
  cancelContact(
    args: CancelContactCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CancelContactCommandOutput>;
  cancelContact(
    args: CancelContactCommandInput,
    cb: (err: any, data?: CancelContactCommandOutput) => void
  ): void;
  cancelContact(
    args: CancelContactCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CancelContactCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateConfigCommand}
   */
  createConfig(
    args: CreateConfigCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CreateConfigCommandOutput>;
  createConfig(
    args: CreateConfigCommandInput,
    cb: (err: any, data?: CreateConfigCommandOutput) => void
  ): void;
  createConfig(
    args: CreateConfigCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CreateConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataflowEndpointGroupCommand}
   */
  createDataflowEndpointGroup(
    args: CreateDataflowEndpointGroupCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CreateDataflowEndpointGroupCommandOutput>;
  createDataflowEndpointGroup(
    args: CreateDataflowEndpointGroupCommandInput,
    cb: (err: any, data?: CreateDataflowEndpointGroupCommandOutput) => void
  ): void;
  createDataflowEndpointGroup(
    args: CreateDataflowEndpointGroupCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CreateDataflowEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDataflowEndpointGroupV2Command}
   */
  createDataflowEndpointGroupV2(
    args: CreateDataflowEndpointGroupV2CommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CreateDataflowEndpointGroupV2CommandOutput>;
  createDataflowEndpointGroupV2(
    args: CreateDataflowEndpointGroupV2CommandInput,
    cb: (err: any, data?: CreateDataflowEndpointGroupV2CommandOutput) => void
  ): void;
  createDataflowEndpointGroupV2(
    args: CreateDataflowEndpointGroupV2CommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CreateDataflowEndpointGroupV2CommandOutput) => void
  ): void;

  /**
   * @see {@link CreateEphemerisCommand}
   */
  createEphemeris(
    args: CreateEphemerisCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CreateEphemerisCommandOutput>;
  createEphemeris(
    args: CreateEphemerisCommandInput,
    cb: (err: any, data?: CreateEphemerisCommandOutput) => void
  ): void;
  createEphemeris(
    args: CreateEphemerisCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CreateEphemerisCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateMissionProfileCommand}
   */
  createMissionProfile(
    args: CreateMissionProfileCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<CreateMissionProfileCommandOutput>;
  createMissionProfile(
    args: CreateMissionProfileCommandInput,
    cb: (err: any, data?: CreateMissionProfileCommandOutput) => void
  ): void;
  createMissionProfile(
    args: CreateMissionProfileCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: CreateMissionProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteConfigCommand}
   */
  deleteConfig(
    args: DeleteConfigCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DeleteConfigCommandOutput>;
  deleteConfig(
    args: DeleteConfigCommandInput,
    cb: (err: any, data?: DeleteConfigCommandOutput) => void
  ): void;
  deleteConfig(
    args: DeleteConfigCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DeleteConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDataflowEndpointGroupCommand}
   */
  deleteDataflowEndpointGroup(
    args: DeleteDataflowEndpointGroupCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DeleteDataflowEndpointGroupCommandOutput>;
  deleteDataflowEndpointGroup(
    args: DeleteDataflowEndpointGroupCommandInput,
    cb: (err: any, data?: DeleteDataflowEndpointGroupCommandOutput) => void
  ): void;
  deleteDataflowEndpointGroup(
    args: DeleteDataflowEndpointGroupCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DeleteDataflowEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteEphemerisCommand}
   */
  deleteEphemeris(
    args: DeleteEphemerisCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DeleteEphemerisCommandOutput>;
  deleteEphemeris(
    args: DeleteEphemerisCommandInput,
    cb: (err: any, data?: DeleteEphemerisCommandOutput) => void
  ): void;
  deleteEphemeris(
    args: DeleteEphemerisCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DeleteEphemerisCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteMissionProfileCommand}
   */
  deleteMissionProfile(
    args: DeleteMissionProfileCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DeleteMissionProfileCommandOutput>;
  deleteMissionProfile(
    args: DeleteMissionProfileCommandInput,
    cb: (err: any, data?: DeleteMissionProfileCommandOutput) => void
  ): void;
  deleteMissionProfile(
    args: DeleteMissionProfileCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DeleteMissionProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactCommand}
   */
  describeContact(
    args: DescribeContactCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DescribeContactCommandOutput>;
  describeContact(
    args: DescribeContactCommandInput,
    cb: (err: any, data?: DescribeContactCommandOutput) => void
  ): void;
  describeContact(
    args: DescribeContactCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DescribeContactCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeContactVersionCommand}
   */
  describeContactVersion(
    args: DescribeContactVersionCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DescribeContactVersionCommandOutput>;
  describeContactVersion(
    args: DescribeContactVersionCommandInput,
    cb: (err: any, data?: DescribeContactVersionCommandOutput) => void
  ): void;
  describeContactVersion(
    args: DescribeContactVersionCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DescribeContactVersionCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeEphemerisCommand}
   */
  describeEphemeris(
    args: DescribeEphemerisCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<DescribeEphemerisCommandOutput>;
  describeEphemeris(
    args: DescribeEphemerisCommandInput,
    cb: (err: any, data?: DescribeEphemerisCommandOutput) => void
  ): void;
  describeEphemeris(
    args: DescribeEphemerisCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: DescribeEphemerisCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentConfigurationCommand}
   */
  getAgentConfiguration(
    args: GetAgentConfigurationCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetAgentConfigurationCommandOutput>;
  getAgentConfiguration(
    args: GetAgentConfigurationCommandInput,
    cb: (err: any, data?: GetAgentConfigurationCommandOutput) => void
  ): void;
  getAgentConfiguration(
    args: GetAgentConfigurationCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetAgentConfigurationCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAgentTaskResponseUrlCommand}
   */
  getAgentTaskResponseUrl(
    args: GetAgentTaskResponseUrlCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetAgentTaskResponseUrlCommandOutput>;
  getAgentTaskResponseUrl(
    args: GetAgentTaskResponseUrlCommandInput,
    cb: (err: any, data?: GetAgentTaskResponseUrlCommandOutput) => void
  ): void;
  getAgentTaskResponseUrl(
    args: GetAgentTaskResponseUrlCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetAgentTaskResponseUrlCommandOutput) => void
  ): void;

  /**
   * @see {@link GetConfigCommand}
   */
  getConfig(
    args: GetConfigCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetConfigCommandOutput>;
  getConfig(
    args: GetConfigCommandInput,
    cb: (err: any, data?: GetConfigCommandOutput) => void
  ): void;
  getConfig(
    args: GetConfigCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link GetDataflowEndpointGroupCommand}
   */
  getDataflowEndpointGroup(
    args: GetDataflowEndpointGroupCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetDataflowEndpointGroupCommandOutput>;
  getDataflowEndpointGroup(
    args: GetDataflowEndpointGroupCommandInput,
    cb: (err: any, data?: GetDataflowEndpointGroupCommandOutput) => void
  ): void;
  getDataflowEndpointGroup(
    args: GetDataflowEndpointGroupCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetDataflowEndpointGroupCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMinuteUsageCommand}
   */
  getMinuteUsage(
    args: GetMinuteUsageCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetMinuteUsageCommandOutput>;
  getMinuteUsage(
    args: GetMinuteUsageCommandInput,
    cb: (err: any, data?: GetMinuteUsageCommandOutput) => void
  ): void;
  getMinuteUsage(
    args: GetMinuteUsageCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetMinuteUsageCommandOutput) => void
  ): void;

  /**
   * @see {@link GetMissionProfileCommand}
   */
  getMissionProfile(
    args: GetMissionProfileCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetMissionProfileCommandOutput>;
  getMissionProfile(
    args: GetMissionProfileCommandInput,
    cb: (err: any, data?: GetMissionProfileCommandOutput) => void
  ): void;
  getMissionProfile(
    args: GetMissionProfileCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetMissionProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link GetSatelliteCommand}
   */
  getSatellite(
    args: GetSatelliteCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<GetSatelliteCommandOutput>;
  getSatellite(
    args: GetSatelliteCommandInput,
    cb: (err: any, data?: GetSatelliteCommandOutput) => void
  ): void;
  getSatellite(
    args: GetSatelliteCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: GetSatelliteCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAntennasCommand}
   */
  listAntennas(
    args: ListAntennasCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListAntennasCommandOutput>;
  listAntennas(
    args: ListAntennasCommandInput,
    cb: (err: any, data?: ListAntennasCommandOutput) => void
  ): void;
  listAntennas(
    args: ListAntennasCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListAntennasCommandOutput) => void
  ): void;

  /**
   * @see {@link ListConfigsCommand}
   */
  listConfigs(): Promise<ListConfigsCommandOutput>;
  listConfigs(
    args: ListConfigsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListConfigsCommandOutput>;
  listConfigs(
    args: ListConfigsCommandInput,
    cb: (err: any, data?: ListConfigsCommandOutput) => void
  ): void;
  listConfigs(
    args: ListConfigsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListConfigsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactsCommand}
   */
  listContacts(
    args: ListContactsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListContactsCommandOutput>;
  listContacts(
    args: ListContactsCommandInput,
    cb: (err: any, data?: ListContactsCommandOutput) => void
  ): void;
  listContacts(
    args: ListContactsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListContactsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListContactVersionsCommand}
   */
  listContactVersions(
    args: ListContactVersionsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListContactVersionsCommandOutput>;
  listContactVersions(
    args: ListContactVersionsCommandInput,
    cb: (err: any, data?: ListContactVersionsCommandOutput) => void
  ): void;
  listContactVersions(
    args: ListContactVersionsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListContactVersionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDataflowEndpointGroupsCommand}
   */
  listDataflowEndpointGroups(): Promise<ListDataflowEndpointGroupsCommandOutput>;
  listDataflowEndpointGroups(
    args: ListDataflowEndpointGroupsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListDataflowEndpointGroupsCommandOutput>;
  listDataflowEndpointGroups(
    args: ListDataflowEndpointGroupsCommandInput,
    cb: (err: any, data?: ListDataflowEndpointGroupsCommandOutput) => void
  ): void;
  listDataflowEndpointGroups(
    args: ListDataflowEndpointGroupsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListDataflowEndpointGroupsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListEphemeridesCommand}
   */
  listEphemerides(
    args: ListEphemeridesCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListEphemeridesCommandOutput>;
  listEphemerides(
    args: ListEphemeridesCommandInput,
    cb: (err: any, data?: ListEphemeridesCommandOutput) => void
  ): void;
  listEphemerides(
    args: ListEphemeridesCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListEphemeridesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroundStationReservationsCommand}
   */
  listGroundStationReservations(
    args: ListGroundStationReservationsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListGroundStationReservationsCommandOutput>;
  listGroundStationReservations(
    args: ListGroundStationReservationsCommandInput,
    cb: (err: any, data?: ListGroundStationReservationsCommandOutput) => void
  ): void;
  listGroundStationReservations(
    args: ListGroundStationReservationsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListGroundStationReservationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListGroundStationsCommand}
   */
  listGroundStations(): Promise<ListGroundStationsCommandOutput>;
  listGroundStations(
    args: ListGroundStationsCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListGroundStationsCommandOutput>;
  listGroundStations(
    args: ListGroundStationsCommandInput,
    cb: (err: any, data?: ListGroundStationsCommandOutput) => void
  ): void;
  listGroundStations(
    args: ListGroundStationsCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListGroundStationsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListMissionProfilesCommand}
   */
  listMissionProfiles(): Promise<ListMissionProfilesCommandOutput>;
  listMissionProfiles(
    args: ListMissionProfilesCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListMissionProfilesCommandOutput>;
  listMissionProfiles(
    args: ListMissionProfilesCommandInput,
    cb: (err: any, data?: ListMissionProfilesCommandOutput) => void
  ): void;
  listMissionProfiles(
    args: ListMissionProfilesCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListMissionProfilesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSatellitesCommand}
   */
  listSatellites(): Promise<ListSatellitesCommandOutput>;
  listSatellites(
    args: ListSatellitesCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListSatellitesCommandOutput>;
  listSatellites(
    args: ListSatellitesCommandInput,
    cb: (err: any, data?: ListSatellitesCommandOutput) => void
  ): void;
  listSatellites(
    args: ListSatellitesCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListSatellitesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link RegisterAgentCommand}
   */
  registerAgent(
    args: RegisterAgentCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<RegisterAgentCommandOutput>;
  registerAgent(
    args: RegisterAgentCommandInput,
    cb: (err: any, data?: RegisterAgentCommandOutput) => void
  ): void;
  registerAgent(
    args: RegisterAgentCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: RegisterAgentCommandOutput) => void
  ): void;

  /**
   * @see {@link ReserveContactCommand}
   */
  reserveContact(
    args: ReserveContactCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<ReserveContactCommandOutput>;
  reserveContact(
    args: ReserveContactCommandInput,
    cb: (err: any, data?: ReserveContactCommandOutput) => void
  ): void;
  reserveContact(
    args: ReserveContactCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: ReserveContactCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateAgentStatusCommand}
   */
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UpdateAgentStatusCommandOutput>;
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    cb: (err: any, data?: UpdateAgentStatusCommandOutput) => void
  ): void;
  updateAgentStatus(
    args: UpdateAgentStatusCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UpdateAgentStatusCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateConfigCommand}
   */
  updateConfig(
    args: UpdateConfigCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UpdateConfigCommandOutput>;
  updateConfig(
    args: UpdateConfigCommandInput,
    cb: (err: any, data?: UpdateConfigCommandOutput) => void
  ): void;
  updateConfig(
    args: UpdateConfigCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UpdateConfigCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateContactCommand}
   */
  updateContact(
    args: UpdateContactCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UpdateContactCommandOutput>;
  updateContact(
    args: UpdateContactCommandInput,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;
  updateContact(
    args: UpdateContactCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UpdateContactCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateEphemerisCommand}
   */
  updateEphemeris(
    args: UpdateEphemerisCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UpdateEphemerisCommandOutput>;
  updateEphemeris(
    args: UpdateEphemerisCommandInput,
    cb: (err: any, data?: UpdateEphemerisCommandOutput) => void
  ): void;
  updateEphemeris(
    args: UpdateEphemerisCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UpdateEphemerisCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateMissionProfileCommand}
   */
  updateMissionProfile(
    args: UpdateMissionProfileCommandInput,
    options?: GroundStationRequestOptions
  ): Promise<UpdateMissionProfileCommandOutput>;
  updateMissionProfile(
    args: UpdateMissionProfileCommandInput,
    cb: (err: any, data?: UpdateMissionProfileCommandOutput) => void
  ): void;
  updateMissionProfile(
    args: UpdateMissionProfileCommandInput,
    options: GroundStationRequestOptions,
    cb: (err: any, data?: UpdateMissionProfileCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAntennasCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAntennasCommandOutput}.
   */
  paginateListAntennas(
    args: ListAntennasCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAntennasCommandOutput, NonNullable<ListAntennasCommandOutput["antennaList"]>[number]>;

  /**
   * @see {@link ListConfigsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListConfigsCommandOutput}.
   */
  paginateListConfigs(
    args?: ListConfigsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListConfigsCommandOutput, NonNullable<ListConfigsCommandOutput["configList"]>[number]>;

  /**
   * @see {@link ListContactsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactsCommandOutput}.
   */
  paginateListContacts(
    args: ListContactsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactsCommandOutput, NonNullable<ListContactsCommandOutput["contactList"]>[number]>;

  /**
   * @see {@link ListContactVersionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListContactVersionsCommandOutput}.
   */
  paginateListContactVersions(
    args: ListContactVersionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListContactVersionsCommandOutput, NonNullable<ListContactVersionsCommandOutput["contactVersionsList"]>[number]>;

  /**
   * @see {@link ListDataflowEndpointGroupsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDataflowEndpointGroupsCommandOutput}.
   */
  paginateListDataflowEndpointGroups(
    args?: ListDataflowEndpointGroupsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDataflowEndpointGroupsCommandOutput, NonNullable<ListDataflowEndpointGroupsCommandOutput["dataflowEndpointGroupList"]>[number]>;

  /**
   * @see {@link ListEphemeridesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListEphemeridesCommandOutput}.
   */
  paginateListEphemerides(
    args: ListEphemeridesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListEphemeridesCommandOutput, NonNullable<ListEphemeridesCommandOutput["ephemerides"]>[number]>;

  /**
   * @see {@link ListGroundStationReservationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroundStationReservationsCommandOutput}.
   */
  paginateListGroundStationReservations(
    args: ListGroundStationReservationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroundStationReservationsCommandOutput, NonNullable<ListGroundStationReservationsCommandOutput["reservationList"]>[number]>;

  /**
   * @see {@link ListGroundStationsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListGroundStationsCommandOutput}.
   */
  paginateListGroundStations(
    args?: ListGroundStationsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListGroundStationsCommandOutput, NonNullable<ListGroundStationsCommandOutput["groundStationList"]>[number]>;

  /**
   * @see {@link ListMissionProfilesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListMissionProfilesCommandOutput}.
   */
  paginateListMissionProfiles(
    args?: ListMissionProfilesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListMissionProfilesCommandOutput, NonNullable<ListMissionProfilesCommandOutput["missionProfileList"]>[number]>;

  /**
   * @see {@link ListSatellitesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSatellitesCommandOutput}.
   */
  paginateListSatellites(
    args?: ListSatellitesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSatellitesCommandOutput, NonNullable<ListSatellitesCommandOutput["satellites"]>[number]>;

  /**
   * @see {@link DescribeContactCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilContactScheduled(
    args: DescribeContactCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<GroundStation>, "client">
  ): Promise<WaiterResult<DescribeContactCommandOutput>>;

  /**
   * @see {@link DescribeContactVersionCommand}
   * @param args - command input.
   * @param waiterConfig - `maxWaitTime` in seconds or waiter config object.
   */
  waitUntilContactUpdated(
    args: DescribeContactVersionCommandInput,
    waiterConfig: number | Omit<WaiterConfiguration<GroundStation>, "client">
  ): Promise<WaiterResult<DescribeContactVersionCommandOutput>>;
}

/**
 * Welcome to the AWS Ground Station API Reference. AWS Ground Station is a fully managed service that enables you to control satellite
 * communications, downlink and process satellite data, and scale your satellite operations efficiently and cost-effectively without
 * having to build or manage your own ground station infrastructure.
 *
 * @public
 */
export class GroundStation extends GroundStationClient implements GroundStation {}
createAggregatedClient(commands, GroundStation, { paginators, waiters });
