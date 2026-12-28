// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import {
  type BatchGetOfferCommandInput,
  type BatchGetOfferCommandOutput,
  BatchGetOfferCommand,
} from "./commands/BatchGetOfferCommand";
import {
  type BatchGetProductCommandInput,
  type BatchGetProductCommandOutput,
  BatchGetProductCommand,
} from "./commands/BatchGetProductCommand";
import {
  type GetListingCommandInput,
  type GetListingCommandOutput,
  GetListingCommand,
} from "./commands/GetListingCommand";
import { type GetOfferCommandInput, type GetOfferCommandOutput, GetOfferCommand } from "./commands/GetOfferCommand";
import {
  type GetOfferSetCommandInput,
  type GetOfferSetCommandOutput,
  GetOfferSetCommand,
} from "./commands/GetOfferSetCommand";
import {
  type GetOfferTermsCommandInput,
  type GetOfferTermsCommandOutput,
  GetOfferTermsCommand,
} from "./commands/GetOfferTermsCommand";
import {
  type GetPrincipalOfferCommandInput,
  type GetPrincipalOfferCommandOutput,
  GetPrincipalOfferCommand,
} from "./commands/GetPrincipalOfferCommand";
import {
  type GetPrincipalOfferTermsCommandInput,
  type GetPrincipalOfferTermsCommandOutput,
  GetPrincipalOfferTermsCommand,
} from "./commands/GetPrincipalOfferTermsCommand";
import {
  type GetProductCommandInput,
  type GetProductCommandOutput,
  GetProductCommand,
} from "./commands/GetProductCommand";
import {
  type ListFulfillmentOptionsCommandInput,
  type ListFulfillmentOptionsCommandOutput,
  ListFulfillmentOptionsCommand,
} from "./commands/ListFulfillmentOptionsCommand";
import {
  type ListListingAttributesCommandInput,
  type ListListingAttributesCommandOutput,
  ListListingAttributesCommand,
} from "./commands/ListListingAttributesCommand";
import {
  type ListPurchaseOptionsCommandInput,
  type ListPurchaseOptionsCommandOutput,
  ListPurchaseOptionsCommand,
} from "./commands/ListPurchaseOptionsCommand";
import {
  type SearchFacetsCommandInput,
  type SearchFacetsCommandOutput,
  SearchFacetsCommand,
} from "./commands/SearchFacetsCommand";
import {
  type SearchListingsCommandInput,
  type SearchListingsCommandOutput,
  SearchListingsCommand,
} from "./commands/SearchListingsCommand";
import { MarketplaceDiscoveryClient } from "./MarketplaceDiscoveryClient";
import type { SearchFacetType } from "./models/enums";
import { paginateGetOfferTerms } from "./pagination/GetOfferTermsPaginator";
import { paginateGetPrincipalOfferTerms } from "./pagination/GetPrincipalOfferTermsPaginator";
import { paginateListFulfillmentOptions } from "./pagination/ListFulfillmentOptionsPaginator";
import { paginateListListingAttributes } from "./pagination/ListListingAttributesPaginator";
import { paginateListPurchaseOptions } from "./pagination/ListPurchaseOptionsPaginator";
import { paginateSearchFacets } from "./pagination/SearchFacetsPaginator";
import { paginateSearchListings } from "./pagination/SearchListingsPaginator";

const commands = {
  BatchGetOfferCommand,
  BatchGetProductCommand,
  GetListingCommand,
  GetOfferCommand,
  GetOfferSetCommand,
  GetOfferTermsCommand,
  GetPrincipalOfferCommand,
  GetPrincipalOfferTermsCommand,
  GetProductCommand,
  ListFulfillmentOptionsCommand,
  ListListingAttributesCommand,
  ListPurchaseOptionsCommand,
  SearchFacetsCommand,
  SearchListingsCommand,
};
const paginators = {
  paginateGetOfferTerms,
  paginateGetPrincipalOfferTerms,
  paginateListFulfillmentOptions,
  paginateListListingAttributes,
  paginateListPurchaseOptions,
  paginateSearchFacets,
  paginateSearchListings,
};

/**
 * @public
 */
export interface MarketplaceDiscoveryRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface MarketplaceDiscovery {
  /**
   * @see {@link BatchGetOfferCommand}
   */
  batchGetOffer(
    args: BatchGetOfferCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<BatchGetOfferCommandOutput>;
  batchGetOffer(
    args: BatchGetOfferCommandInput,
    cb: (err: any, data?: BatchGetOfferCommandOutput) => void
  ): void;
  batchGetOffer(
    args: BatchGetOfferCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: BatchGetOfferCommandOutput) => void
  ): void;

  /**
   * @see {@link BatchGetProductCommand}
   */
  batchGetProduct(
    args: BatchGetProductCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<BatchGetProductCommandOutput>;
  batchGetProduct(
    args: BatchGetProductCommandInput,
    cb: (err: any, data?: BatchGetProductCommandOutput) => void
  ): void;
  batchGetProduct(
    args: BatchGetProductCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: BatchGetProductCommandOutput) => void
  ): void;

  /**
   * @see {@link GetListingCommand}
   */
  getListing(
    args: GetListingCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetListingCommandOutput>;
  getListing(
    args: GetListingCommandInput,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;
  getListing(
    args: GetListingCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetListingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOfferCommand}
   */
  getOffer(
    args: GetOfferCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetOfferCommandOutput>;
  getOffer(
    args: GetOfferCommandInput,
    cb: (err: any, data?: GetOfferCommandOutput) => void
  ): void;
  getOffer(
    args: GetOfferCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetOfferCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOfferSetCommand}
   */
  getOfferSet(
    args: GetOfferSetCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetOfferSetCommandOutput>;
  getOfferSet(
    args: GetOfferSetCommandInput,
    cb: (err: any, data?: GetOfferSetCommandOutput) => void
  ): void;
  getOfferSet(
    args: GetOfferSetCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetOfferSetCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOfferTermsCommand}
   */
  getOfferTerms(
    args: GetOfferTermsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetOfferTermsCommandOutput>;
  getOfferTerms(
    args: GetOfferTermsCommandInput,
    cb: (err: any, data?: GetOfferTermsCommandOutput) => void
  ): void;
  getOfferTerms(
    args: GetOfferTermsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetOfferTermsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPrincipalOfferCommand}
   */
  getPrincipalOffer(
    args: GetPrincipalOfferCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetPrincipalOfferCommandOutput>;
  getPrincipalOffer(
    args: GetPrincipalOfferCommandInput,
    cb: (err: any, data?: GetPrincipalOfferCommandOutput) => void
  ): void;
  getPrincipalOffer(
    args: GetPrincipalOfferCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetPrincipalOfferCommandOutput) => void
  ): void;

  /**
   * @see {@link GetPrincipalOfferTermsCommand}
   */
  getPrincipalOfferTerms(
    args: GetPrincipalOfferTermsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetPrincipalOfferTermsCommandOutput>;
  getPrincipalOfferTerms(
    args: GetPrincipalOfferTermsCommandInput,
    cb: (err: any, data?: GetPrincipalOfferTermsCommandOutput) => void
  ): void;
  getPrincipalOfferTerms(
    args: GetPrincipalOfferTermsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetPrincipalOfferTermsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetProductCommand}
   */
  getProduct(
    args: GetProductCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<GetProductCommandOutput>;
  getProduct(
    args: GetProductCommandInput,
    cb: (err: any, data?: GetProductCommandOutput) => void
  ): void;
  getProduct(
    args: GetProductCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: GetProductCommandOutput) => void
  ): void;

  /**
   * @see {@link ListFulfillmentOptionsCommand}
   */
  listFulfillmentOptions(
    args: ListFulfillmentOptionsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<ListFulfillmentOptionsCommandOutput>;
  listFulfillmentOptions(
    args: ListFulfillmentOptionsCommandInput,
    cb: (err: any, data?: ListFulfillmentOptionsCommandOutput) => void
  ): void;
  listFulfillmentOptions(
    args: ListFulfillmentOptionsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: ListFulfillmentOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link ListListingAttributesCommand}
   */
  listListingAttributes(
    args: ListListingAttributesCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<ListListingAttributesCommandOutput>;
  listListingAttributes(
    args: ListListingAttributesCommandInput,
    cb: (err: any, data?: ListListingAttributesCommandOutput) => void
  ): void;
  listListingAttributes(
    args: ListListingAttributesCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: ListListingAttributesCommandOutput) => void
  ): void;

  /**
   * @see {@link ListPurchaseOptionsCommand}
   */
  listPurchaseOptions(): Promise<ListPurchaseOptionsCommandOutput>;
  listPurchaseOptions(
    args: ListPurchaseOptionsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<ListPurchaseOptionsCommandOutput>;
  listPurchaseOptions(
    args: ListPurchaseOptionsCommandInput,
    cb: (err: any, data?: ListPurchaseOptionsCommandOutput) => void
  ): void;
  listPurchaseOptions(
    args: ListPurchaseOptionsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: ListPurchaseOptionsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchFacetsCommand}
   */
  searchFacets(): Promise<SearchFacetsCommandOutput>;
  searchFacets(
    args: SearchFacetsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<SearchFacetsCommandOutput>;
  searchFacets(
    args: SearchFacetsCommandInput,
    cb: (err: any, data?: SearchFacetsCommandOutput) => void
  ): void;
  searchFacets(
    args: SearchFacetsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: SearchFacetsCommandOutput) => void
  ): void;

  /**
   * @see {@link SearchListingsCommand}
   */
  searchListings(): Promise<SearchListingsCommandOutput>;
  searchListings(
    args: SearchListingsCommandInput,
    options?: MarketplaceDiscoveryRequestOptions
  ): Promise<SearchListingsCommandOutput>;
  searchListings(
    args: SearchListingsCommandInput,
    cb: (err: any, data?: SearchListingsCommandOutput) => void
  ): void;
  searchListings(
    args: SearchListingsCommandInput,
    options: MarketplaceDiscoveryRequestOptions,
    cb: (err: any, data?: SearchListingsCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOfferTermsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetOfferTermsCommandOutput}.
   */
  paginateGetOfferTerms(
    args: GetOfferTermsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetOfferTermsCommandOutput, NonNullable<GetOfferTermsCommandOutput["offerTerms"]>[number]>;

  /**
   * @see {@link GetPrincipalOfferTermsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link GetPrincipalOfferTermsCommandOutput}.
   */
  paginateGetPrincipalOfferTerms(
    args: GetPrincipalOfferTermsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<GetPrincipalOfferTermsCommandOutput, NonNullable<GetPrincipalOfferTermsCommandOutput["terms"]>[number]>;

  /**
   * @see {@link ListFulfillmentOptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListFulfillmentOptionsCommandOutput}.
   */
  paginateListFulfillmentOptions(
    args: ListFulfillmentOptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListFulfillmentOptionsCommandOutput, NonNullable<ListFulfillmentOptionsCommandOutput["fulfillmentOptions"]>[number]>;

  /**
   * @see {@link ListListingAttributesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListListingAttributesCommandOutput}.
   */
  paginateListListingAttributes(
    args: ListListingAttributesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListListingAttributesCommandOutput, NonNullable<ListListingAttributesCommandOutput["listingAttributes"]>[number]>;

  /**
   * @see {@link ListPurchaseOptionsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListPurchaseOptionsCommandOutput}.
   */
  paginateListPurchaseOptions(
    args?: ListPurchaseOptionsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListPurchaseOptionsCommandOutput, NonNullable<ListPurchaseOptionsCommandOutput["purchaseOptions"]>[number]>;

  /**
   * @see {@link SearchFacetsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchFacetsCommandOutput}.
   */
  paginateSearchFacets(
    args?: SearchFacetsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchFacetsCommandOutput, [SearchFacetType, Exclude<NonNullable<SearchFacetsCommandOutput["listingFacets"]>[SearchFacetType], undefined>]>;

  /**
   * @see {@link SearchListingsCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link SearchListingsCommandOutput}.
   */
  paginateSearchListings(
    args?: SearchListingsCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<SearchListingsCommandOutput, NonNullable<SearchListingsCommandOutput["listingSummaries"]>[number]>;
}

/**
 * With the AWS Marketplace Discovery API (Discovery API), you have programmatic access to the AWS Marketplace catalog. You can search and
 * browse listings, retrieve product details and fulfillment options, and access public and private offer pricing and terms. For more
 * information, see [Using the AWS Marketplace Discovery
 * API](https://docs.aws.amazon.com/marketplace/latest/developerguide/discovery-apis.html) in the *AWS Marketplace Developer Guide*.
 *
 * @public
 */
export class MarketplaceDiscovery extends MarketplaceDiscoveryClient implements MarketplaceDiscovery {}
createAggregatedClient(commands, MarketplaceDiscovery, { paginators });
