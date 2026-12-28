// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type AssociateFraudsterCommandInput,
  type AssociateFraudsterCommandOutput,
  AssociateFraudsterCommand,
} from "./commands/AssociateFraudsterCommand";
import {
  type CreateDomainCommandInput,
  type CreateDomainCommandOutput,
  CreateDomainCommand,
} from "./commands/CreateDomainCommand";
import {
  type CreateWatchlistCommandInput,
  type CreateWatchlistCommandOutput,
  CreateWatchlistCommand,
} from "./commands/CreateWatchlistCommand";
import {
  type DeleteDomainCommandInput,
  type DeleteDomainCommandOutput,
  DeleteDomainCommand,
} from "./commands/DeleteDomainCommand";
import {
  type DeleteFraudsterCommandInput,
  type DeleteFraudsterCommandOutput,
  DeleteFraudsterCommand,
} from "./commands/DeleteFraudsterCommand";
import {
  type DeleteSpeakerCommandInput,
  type DeleteSpeakerCommandOutput,
  DeleteSpeakerCommand,
} from "./commands/DeleteSpeakerCommand";
import {
  type DeleteWatchlistCommandInput,
  type DeleteWatchlistCommandOutput,
  DeleteWatchlistCommand,
} from "./commands/DeleteWatchlistCommand";
import {
  type DescribeDomainCommandInput,
  type DescribeDomainCommandOutput,
  DescribeDomainCommand,
} from "./commands/DescribeDomainCommand";
import {
  type DescribeFraudsterCommandInput,
  type DescribeFraudsterCommandOutput,
  DescribeFraudsterCommand,
} from "./commands/DescribeFraudsterCommand";
import {
  type DescribeFraudsterRegistrationJobCommandInput,
  type DescribeFraudsterRegistrationJobCommandOutput,
  DescribeFraudsterRegistrationJobCommand,
} from "./commands/DescribeFraudsterRegistrationJobCommand";
import {
  type DescribeSpeakerCommandInput,
  type DescribeSpeakerCommandOutput,
  DescribeSpeakerCommand,
} from "./commands/DescribeSpeakerCommand";
import {
  type DescribeSpeakerEnrollmentJobCommandInput,
  type DescribeSpeakerEnrollmentJobCommandOutput,
  DescribeSpeakerEnrollmentJobCommand,
} from "./commands/DescribeSpeakerEnrollmentJobCommand";
import {
  type DescribeWatchlistCommandInput,
  type DescribeWatchlistCommandOutput,
  DescribeWatchlistCommand,
} from "./commands/DescribeWatchlistCommand";
import {
  type DisassociateFraudsterCommandInput,
  type DisassociateFraudsterCommandOutput,
  DisassociateFraudsterCommand,
} from "./commands/DisassociateFraudsterCommand";
import {
  type EvaluateSessionCommandInput,
  type EvaluateSessionCommandOutput,
  EvaluateSessionCommand,
} from "./commands/EvaluateSessionCommand";
import {
  type ListDomainsCommandInput,
  type ListDomainsCommandOutput,
  ListDomainsCommand,
} from "./commands/ListDomainsCommand";
import {
  type ListFraudsterRegistrationJobsCommandInput,
  type ListFraudsterRegistrationJobsCommandOutput,
  ListFraudsterRegistrationJobsCommand,
} from "./commands/ListFraudsterRegistrationJobsCommand";
import {
  type ListFraudstersCommandInput,
  type ListFraudstersCommandOutput,
  ListFraudstersCommand,
} from "./commands/ListFraudstersCommand";
import {
  type ListSpeakerEnrollmentJobsCommandInput,
  type ListSpeakerEnrollmentJobsCommandOutput,
  ListSpeakerEnrollmentJobsCommand,
} from "./commands/ListSpeakerEnrollmentJobsCommand";
import {
  type ListSpeakersCommandInput,
  type ListSpeakersCommandOutput,
  ListSpeakersCommand,
} from "./commands/ListSpeakersCommand";
import {
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTagsForResourceCommand,
} from "./commands/ListTagsForResourceCommand";
import {
  type ListWatchlistsCommandInput,
  type ListWatchlistsCommandOutput,
  ListWatchlistsCommand,
} from "./commands/ListWatchlistsCommand";
import {
  type OptOutSpeakerCommandInput,
  type OptOutSpeakerCommandOutput,
  OptOutSpeakerCommand,
} from "./commands/OptOutSpeakerCommand";
import {
  type StartFraudsterRegistrationJobCommandInput,
  type StartFraudsterRegistrationJobCommandOutput,
  StartFraudsterRegistrationJobCommand,
} from "./commands/StartFraudsterRegistrationJobCommand";
import {
  type StartSpeakerEnrollmentJobCommandInput,
  type StartSpeakerEnrollmentJobCommandOutput,
  StartSpeakerEnrollmentJobCommand,
} from "./commands/StartSpeakerEnrollmentJobCommand";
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
  type UpdateDomainCommandInput,
  type UpdateDomainCommandOutput,
  UpdateDomainCommand,
} from "./commands/UpdateDomainCommand";
import {
  type UpdateWatchlistCommandInput,
  type UpdateWatchlistCommandOutput,
  UpdateWatchlistCommand,
} from "./commands/UpdateWatchlistCommand";
import { paginateListDomains } from "./pagination/ListDomainsPaginator";
import { paginateListFraudsterRegistrationJobs } from "./pagination/ListFraudsterRegistrationJobsPaginator";
import { paginateListFraudsters } from "./pagination/ListFraudstersPaginator";
import { paginateListSpeakerEnrollmentJobs } from "./pagination/ListSpeakerEnrollmentJobsPaginator";
import { paginateListSpeakers } from "./pagination/ListSpeakersPaginator";
import { paginateListWatchlists } from "./pagination/ListWatchlistsPaginator";
import { VoiceIDClient } from "./VoiceIDClient";

const commands = {
  AssociateFraudsterCommand,
  CreateDomainCommand,
  CreateWatchlistCommand,
  DeleteDomainCommand,
  DeleteFraudsterCommand,
  DeleteSpeakerCommand,
  DeleteWatchlistCommand,
  DescribeDomainCommand,
  DescribeFraudsterCommand,
  DescribeFraudsterRegistrationJobCommand,
  DescribeSpeakerCommand,
  DescribeSpeakerEnrollmentJobCommand,
  DescribeWatchlistCommand,
  DisassociateFraudsterCommand,
  EvaluateSessionCommand,
  ListDomainsCommand,
  ListFraudsterRegistrationJobsCommand,
  ListFraudstersCommand,
  ListSpeakerEnrollmentJobsCommand,
  ListSpeakersCommand,
  ListTagsForResourceCommand,
  ListWatchlistsCommand,
  OptOutSpeakerCommand,
  StartFraudsterRegistrationJobCommand,
  StartSpeakerEnrollmentJobCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateDomainCommand,
  UpdateWatchlistCommand,
};
const paginators = {
  paginateListDomains,
  paginateListFraudsterRegistrationJobs,
  paginateListFraudsters,
  paginateListSpeakerEnrollmentJobs,
  paginateListSpeakers,
  paginateListWatchlists,
};

/**
 * @public
 */
export interface VoiceIDRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface VoiceID {
  /**
   * @see {@link AssociateFraudsterCommand}
   */
  associateFraudster(
    args: AssociateFraudsterCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<AssociateFraudsterCommandOutput>;
  associateFraudster(
    args: AssociateFraudsterCommandInput,
    cb: (err: any, data?: AssociateFraudsterCommandOutput) => void
  ): void;
  associateFraudster(
    args: AssociateFraudsterCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: AssociateFraudsterCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateDomainCommand}
   */
  createDomain(
    args: CreateDomainCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<CreateDomainCommandOutput>;
  createDomain(
    args: CreateDomainCommandInput,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;
  createDomain(
    args: CreateDomainCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: CreateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link CreateWatchlistCommand}
   */
  createWatchlist(
    args: CreateWatchlistCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<CreateWatchlistCommandOutput>;
  createWatchlist(
    args: CreateWatchlistCommandInput,
    cb: (err: any, data?: CreateWatchlistCommandOutput) => void
  ): void;
  createWatchlist(
    args: CreateWatchlistCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: CreateWatchlistCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteDomainCommand}
   */
  deleteDomain(
    args: DeleteDomainCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DeleteDomainCommandOutput>;
  deleteDomain(
    args: DeleteDomainCommandInput,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;
  deleteDomain(
    args: DeleteDomainCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DeleteDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteFraudsterCommand}
   */
  deleteFraudster(
    args: DeleteFraudsterCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DeleteFraudsterCommandOutput>;
  deleteFraudster(
    args: DeleteFraudsterCommandInput,
    cb: (err: any, data?: DeleteFraudsterCommandOutput) => void
  ): void;
  deleteFraudster(
    args: DeleteFraudsterCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DeleteFraudsterCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteSpeakerCommand}
   */
  deleteSpeaker(
    args: DeleteSpeakerCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DeleteSpeakerCommandOutput>;
  deleteSpeaker(
    args: DeleteSpeakerCommandInput,
    cb: (err: any, data?: DeleteSpeakerCommandOutput) => void
  ): void;
  deleteSpeaker(
    args: DeleteSpeakerCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DeleteSpeakerCommandOutput) => void
  ): void;

  /**
   * @see {@link DeleteWatchlistCommand}
   */
  deleteWatchlist(
    args: DeleteWatchlistCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DeleteWatchlistCommandOutput>;
  deleteWatchlist(
    args: DeleteWatchlistCommandInput,
    cb: (err: any, data?: DeleteWatchlistCommandOutput) => void
  ): void;
  deleteWatchlist(
    args: DeleteWatchlistCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DeleteWatchlistCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeDomainCommand}
   */
  describeDomain(
    args: DescribeDomainCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeDomainCommandOutput>;
  describeDomain(
    args: DescribeDomainCommandInput,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;
  describeDomain(
    args: DescribeDomainCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFraudsterCommand}
   */
  describeFraudster(
    args: DescribeFraudsterCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeFraudsterCommandOutput>;
  describeFraudster(
    args: DescribeFraudsterCommandInput,
    cb: (err: any, data?: DescribeFraudsterCommandOutput) => void
  ): void;
  describeFraudster(
    args: DescribeFraudsterCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeFraudsterCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeFraudsterRegistrationJobCommand}
   */
  describeFraudsterRegistrationJob(
    args: DescribeFraudsterRegistrationJobCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeFraudsterRegistrationJobCommandOutput>;
  describeFraudsterRegistrationJob(
    args: DescribeFraudsterRegistrationJobCommandInput,
    cb: (err: any, data?: DescribeFraudsterRegistrationJobCommandOutput) => void
  ): void;
  describeFraudsterRegistrationJob(
    args: DescribeFraudsterRegistrationJobCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeFraudsterRegistrationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpeakerCommand}
   */
  describeSpeaker(
    args: DescribeSpeakerCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeSpeakerCommandOutput>;
  describeSpeaker(
    args: DescribeSpeakerCommandInput,
    cb: (err: any, data?: DescribeSpeakerCommandOutput) => void
  ): void;
  describeSpeaker(
    args: DescribeSpeakerCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeSpeakerCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeSpeakerEnrollmentJobCommand}
   */
  describeSpeakerEnrollmentJob(
    args: DescribeSpeakerEnrollmentJobCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeSpeakerEnrollmentJobCommandOutput>;
  describeSpeakerEnrollmentJob(
    args: DescribeSpeakerEnrollmentJobCommandInput,
    cb: (err: any, data?: DescribeSpeakerEnrollmentJobCommandOutput) => void
  ): void;
  describeSpeakerEnrollmentJob(
    args: DescribeSpeakerEnrollmentJobCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeSpeakerEnrollmentJobCommandOutput) => void
  ): void;

  /**
   * @see {@link DescribeWatchlistCommand}
   */
  describeWatchlist(
    args: DescribeWatchlistCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DescribeWatchlistCommandOutput>;
  describeWatchlist(
    args: DescribeWatchlistCommandInput,
    cb: (err: any, data?: DescribeWatchlistCommandOutput) => void
  ): void;
  describeWatchlist(
    args: DescribeWatchlistCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DescribeWatchlistCommandOutput) => void
  ): void;

  /**
   * @see {@link DisassociateFraudsterCommand}
   */
  disassociateFraudster(
    args: DisassociateFraudsterCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<DisassociateFraudsterCommandOutput>;
  disassociateFraudster(
    args: DisassociateFraudsterCommandInput,
    cb: (err: any, data?: DisassociateFraudsterCommandOutput) => void
  ): void;
  disassociateFraudster(
    args: DisassociateFraudsterCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: DisassociateFraudsterCommandOutput) => void
  ): void;

  /**
   * @see {@link EvaluateSessionCommand}
   */
  evaluateSession(
    args: EvaluateSessionCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<EvaluateSessionCommandOutput>;
  evaluateSession(
    args: EvaluateSessionCommandInput,
    cb: (err: any, data?: EvaluateSessionCommandOutput) => void
  ): void;
  evaluateSession(
    args: EvaluateSessionCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: EvaluateSessionCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   */
  listDomains(): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListDomainsCommandOutput>;
  listDomains(
    args: ListDomainsCommandInput,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;
  listDomains(
    args: ListDomainsCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListDomainsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFraudsterRegistrationJobsCommand}
   */
  listFraudsterRegistrationJobs(
    args: ListFraudsterRegistrationJobsCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListFraudsterRegistrationJobsCommandOutput>;
  listFraudsterRegistrationJobs(
    args: ListFraudsterRegistrationJobsCommandInput,
    cb: (err: any, data?: ListFraudsterRegistrationJobsCommandOutput) => void
  ): void;
  listFraudsterRegistrationJobs(
    args: ListFraudsterRegistrationJobsCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListFraudsterRegistrationJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFraudstersCommand}
   */
  listFraudsters(
    args: ListFraudstersCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListFraudstersCommandOutput>;
  listFraudsters(
    args: ListFraudstersCommandInput,
    cb: (err: any, data?: ListFraudstersCommandOutput) => void
  ): void;
  listFraudsters(
    args: ListFraudstersCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListFraudstersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSpeakerEnrollmentJobsCommand}
   */
  listSpeakerEnrollmentJobs(
    args: ListSpeakerEnrollmentJobsCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListSpeakerEnrollmentJobsCommandOutput>;
  listSpeakerEnrollmentJobs(
    args: ListSpeakerEnrollmentJobsCommandInput,
    cb: (err: any, data?: ListSpeakerEnrollmentJobsCommandOutput) => void
  ): void;
  listSpeakerEnrollmentJobs(
    args: ListSpeakerEnrollmentJobsCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListSpeakerEnrollmentJobsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListSpeakersCommand}
   */
  listSpeakers(
    args: ListSpeakersCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListSpeakersCommandOutput>;
  listSpeakers(
    args: ListSpeakersCommandInput,
    cb: (err: any, data?: ListSpeakersCommandOutput) => void
  ): void;
  listSpeakers(
    args: ListSpeakersCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListSpeakersCommandOutput) => void
  ): void;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListTagsForResourceCommandOutput>;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListTagsForResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link ListWatchlistsCommand}
   */
  listWatchlists(
    args: ListWatchlistsCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<ListWatchlistsCommandOutput>;
  listWatchlists(
    args: ListWatchlistsCommandInput,
    cb: (err: any, data?: ListWatchlistsCommandOutput) => void
  ): void;
  listWatchlists(
    args: ListWatchlistsCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: ListWatchlistsCommandOutput) => void
  ): void;

  /**
   * @see {@link OptOutSpeakerCommand}
   */
  optOutSpeaker(
    args: OptOutSpeakerCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<OptOutSpeakerCommandOutput>;
  optOutSpeaker(
    args: OptOutSpeakerCommandInput,
    cb: (err: any, data?: OptOutSpeakerCommandOutput) => void
  ): void;
  optOutSpeaker(
    args: OptOutSpeakerCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: OptOutSpeakerCommandOutput) => void
  ): void;

  /**
   * @see {@link StartFraudsterRegistrationJobCommand}
   */
  startFraudsterRegistrationJob(
    args: StartFraudsterRegistrationJobCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<StartFraudsterRegistrationJobCommandOutput>;
  startFraudsterRegistrationJob(
    args: StartFraudsterRegistrationJobCommandInput,
    cb: (err: any, data?: StartFraudsterRegistrationJobCommandOutput) => void
  ): void;
  startFraudsterRegistrationJob(
    args: StartFraudsterRegistrationJobCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: StartFraudsterRegistrationJobCommandOutput) => void
  ): void;

  /**
   * @see {@link StartSpeakerEnrollmentJobCommand}
   */
  startSpeakerEnrollmentJob(
    args: StartSpeakerEnrollmentJobCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<StartSpeakerEnrollmentJobCommandOutput>;
  startSpeakerEnrollmentJob(
    args: StartSpeakerEnrollmentJobCommandInput,
    cb: (err: any, data?: StartSpeakerEnrollmentJobCommandOutput) => void
  ): void;
  startSpeakerEnrollmentJob(
    args: StartSpeakerEnrollmentJobCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: StartSpeakerEnrollmentJobCommandOutput) => void
  ): void;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<TagResourceCommandOutput>;
  tagResource(
    args: TagResourceCommandInput,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;
  tagResource(
    args: TagResourceCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: TagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<UntagResourceCommandOutput>;
  untagResource(
    args: UntagResourceCommandInput,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;
  untagResource(
    args: UntagResourceCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: UntagResourceCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateDomainCommand}
   */
  updateDomain(
    args: UpdateDomainCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<UpdateDomainCommandOutput>;
  updateDomain(
    args: UpdateDomainCommandInput,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;
  updateDomain(
    args: UpdateDomainCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: UpdateDomainCommandOutput) => void
  ): void;

  /**
   * @see {@link UpdateWatchlistCommand}
   */
  updateWatchlist(
    args: UpdateWatchlistCommandInput,
    options?: VoiceIDRequestOptions
  ): Promise<UpdateWatchlistCommandOutput>;
  updateWatchlist(
    args: UpdateWatchlistCommandInput,
    cb: (err: any, data?: UpdateWatchlistCommandOutput) => void
  ): void;
  updateWatchlist(
    args: UpdateWatchlistCommandInput,
    options: VoiceIDRequestOptions,
    cb: (err: any, data?: UpdateWatchlistCommandOutput) => void
  ): void;

  /**
   * @see {@link ListDomainsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListDomainsCommandOutput}.
   */
  paginateListDomains(
    args?: ListDomainsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["DomainSummaries"]>[number]>;

  /**
   * @see {@link ListFraudsterRegistrationJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFraudsterRegistrationJobsCommandOutput}.
   */
  paginateListFraudsterRegistrationJobs(
    args: ListFraudsterRegistrationJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFraudsterRegistrationJobsCommandOutput, NonNullable<ListFraudsterRegistrationJobsCommandOutput["JobSummaries"]>[number]>;

  /**
   * @see {@link ListFraudstersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFraudstersCommandOutput}.
   */
  paginateListFraudsters(
    args: ListFraudstersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFraudstersCommandOutput, NonNullable<ListFraudstersCommandOutput["FraudsterSummaries"]>[number]>;

  /**
   * @see {@link ListSpeakerEnrollmentJobsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSpeakerEnrollmentJobsCommandOutput}.
   */
  paginateListSpeakerEnrollmentJobs(
    args: ListSpeakerEnrollmentJobsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSpeakerEnrollmentJobsCommandOutput, NonNullable<ListSpeakerEnrollmentJobsCommandOutput["JobSummaries"]>[number]>;

  /**
   * @see {@link ListSpeakersCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListSpeakersCommandOutput}.
   */
  paginateListSpeakers(
    args: ListSpeakersCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListSpeakersCommandOutput, NonNullable<ListSpeakersCommandOutput["SpeakerSummaries"]>[number]>;

  /**
   * @see {@link ListWatchlistsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListWatchlistsCommandOutput}.
   */
  paginateListWatchlists(
    args: ListWatchlistsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListWatchlistsCommandOutput, NonNullable<ListWatchlistsCommandOutput["WatchlistSummaries"]>[number]>;
}

/**
 * Amazon Connect Voice ID provides real-time caller authentication and fraud risk detection, which make voice interactions in contact
 * centers more secure and efficient.
 *
 * @public
 */
export class VoiceID extends VoiceIDClient implements VoiceID {}
createAggregatedClient(commands, VoiceID, { paginators });
