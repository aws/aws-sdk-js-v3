// smithy-typescript generated code
import type {
  BalanceType,
  BankAccountType,
  BatchErrorCode,
  CardBrand,
  CardType,
  DueStatus,
  FinancialRecordSortField,
  FinancialRecordStatus,
  FinancialRecordType,
  InvoiceFrequency,
  LineOfBusiness,
  PaymentInstrumentStatus,
  PaymentMethod,
  SettlementStatus,
  SortOrder,
} from "./enums";

/**
 * A monetary amount expressed as a decimal string in the currency's standard unit.
 *
 * @public
 */
export interface CurrencyAmount {
  /**
   * The amount, as a decimal string, such as `10.99`. The number of decimal places can differ between amounts, for example `0.0` and
   * `1000.24`.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The ISO 4217 currency code for the amount (for example, `USD`).
   *
   * @public
   */
  currency: string | undefined;
}

/**
 * An amount of the balance that `GetAccountBalance` returns: the total for one merchant of record in one currency.
 *
 * @public
 */
export interface AccountBalance {
  /**
   * The amount, in the currency that the records making up this balance were issued in.
   *
   * @public
   */
  amount: CurrencyAmount | undefined;

  /**
   * The merchant of record that issued the invoices or credit memos that make up this amount.
   *
   * @public
   */
  merchantOfRecord: string | undefined;
}

/**
 * A way to identify a financial record. Specify exactly one member: the ID that Amazon Web Services Payments issued, in `identifier`, or
 * the invoice ID that Amazon Web Services Invoicing issued, in `invoiceIdentifier`. If you specify both or neither, the request fails
 * with `ValidationException`.
 *
 * @public
 */
export type FinancialRecordKey =
  | FinancialRecordKey.IdentifierMember
  | FinancialRecordKey.InvoiceIdentifierMember
  | FinancialRecordKey.$UnknownMember;

/**
 * @public
 */
export namespace FinancialRecordKey {
  /**
   * The ID that Amazon Web Services Payments issued for the record.
   *
   * @public
   */
  export interface IdentifierMember {
    identifier: string;
    invoiceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * The invoice ID that Amazon Web Services Invoicing issued for an invoice or a credit memo.
   *
   * @public
   */
  export interface InvoiceIdentifierMember {
    identifier?: never;
    invoiceIdentifier: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    identifier?: never;
    invoiceIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    identifier: (value: string) => T;
    invoiceIdentifier: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface BatchGetFinancialRecordRequest {
  /**
   * The keys of the financial records to retrieve. Each key is either the record's ID or its invoice ID.
   *
   * @public
   */
  keys: FinancialRecordKey[] | undefined;
}

/**
 * The reason that one of the records requested from `BatchGetFinancialRecord` couldn't be returned. The other records in the request are
 * unaffected.
 *
 * @public
 */
export interface FinancialRecordError {
  /**
   * The key of the record that couldn't be retrieved, as you requested it.
   *
   * @public
   */
  key: FinancialRecordKey | undefined;

  /**
   * The error code that indicates why the retrieval failed. The following values are valid:
   *
   * - `NOT_FOUND` – No financial record on your account matches the key.
   * - `INTERNAL_ERROR` – An internal error occurred while processing this record. The other records in the request are unaffected. You can
   *   retry this record.
   *
   * @public
   */
  code: BatchErrorCode | undefined;

  /**
   * A description of why the operation couldn't retrieve this record. The wording can change at any time and isn't localized, so don't
   * parse this value. To handle the error in your code, use `code` instead.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * How much of the record's `amount` is outstanding, processing, settled, and canceled. The four balances add up to `amount`. Each balance
 * is in the currency of `amount`, and a balance with nothing in it is 0.
 *
 * @public
 */
export interface Balances {
  /**
   * The part of the amount that isn't settled and has no settlement in progress. For an invoice, this is what remains to pay. For a credit
   * memo, this is the credit that isn't yet applied. This balance doesn't include `processing`.
   *
   * @public
   */
  outstanding: CurrencyAmount | undefined;

  /**
   * The part of the amount with a settlement in progress, for example a payment that's submitted but not yet confirmed. It moves to
   * `settled` when the settlement completes, and back to `outstanding` when the settlement fails. This balance is more than 0 only when the
   * `status` is `PROCESSING`.
   *
   * @public
   */
  processing: CurrencyAmount | undefined;

  /**
   * The part of the amount that is settled. For an invoice, this is the amount paid or covered by credit memos. For a credit memo, this is
   * the amount applied to invoices. This balance is 0 when nothing is settled yet.
   *
   * @public
   */
  settled: CurrencyAmount | undefined;

  /**
   * The part of the amount that was canceled and isn't settled, for example when an invoice is voided. When a partly settled record is
   * canceled, it keeps its `settled` balance, and the rest of the amount moves to `canceled`. This balance is more than 0 only when the
   * `status` is `CANCELED`.
   *
   * @public
   */
  canceled: CurrencyAmount | undefined;
}

/**
 * The Amazon Web Services business unit that issued a financial record. A business unit has two parts: the merchant of record, which is
 * the Amazon Web Services entity that issued the record, and the line of business within that entity.
 *
 * @public
 */
export interface BusinessUnit {
  /**
   * The Amazon Web Services entity that issued the invoice and collects payment for it, such as `Amazon Web Services, Inc.` or
   * `Amazon Web Services EMEA SARL`. This is the invoicing entity shown in the Amazon Web Services Billing and Cost Management console. For
   * Amazon Web Services Marketplace purchases, it can differ from the seller of record.
   *
   * @public
   */
  merchantOfRecord: string | undefined;

  /**
   * The line of business within the merchant of record that issued the record. This member is absent when the line of business isn't known
   * for the record. The following values are valid:
   *
   * - `AWS_CLOUD_SERVICES` – Your usage of Amazon Web Services services.
   * - `PROSERVE_MARKETING_AND_TRAINING` – Amazon Web Services Professional Services, marketing, and training: consulting, events, and
   *   training that Amazon Web Services sells.
   * - `AWS_MARKETPLACE` – Products that you bought from sellers in Amazon Web Services Marketplace.
   *
   * @public
   */
  lineOfBusiness?: LineOfBusiness | undefined;
}

/**
 * A billing period, as a half-open date range: `startDate` is inclusive and `endDate` is exclusive. Both members are calendar dates,
 * carried as the timestamp of 00:00:00 UTC on that day.
 *
 * @public
 */
export interface BillingPeriod {
  /**
   * The first day of the billing period, inclusive, as the timestamp of 00:00:00 UTC on that day.
   *
   * @public
   */
  startDate: Date | undefined;

  /**
   * The day after the last day of the billing period, exclusive, as the timestamp of 00:00:00 UTC on that day. A calendar month runs from
   * the first of the month to the first of the next month.
   *
   * @public
   */
  endDate: Date | undefined;
}

/**
 * The details of a credit memo: the invoice ID that Amazon Web Services Invoicing issued for it and the billing period that it applies
 * to.
 *
 * @public
 */
export interface CreditMemoDetails {
  /**
   * The invoice ID that Amazon Web Services Invoicing issued for the credit memo: the document number printed on it, shown in the Amazon
   * Web Services Billing and Cost Management console and returned by the Amazon Web Services Invoicing API as `InvoiceId`.
   * `GetFinancialRecord` and `BatchGetFinancialRecord` also accept it, as `invoiceIdentifier`.
   *
   * @public
   */
  invoiceId: string | undefined;

  /**
   * The billing period the credit memo applies to: the period of the usage it credits.
   *
   * @public
   */
  billingPeriod: BillingPeriod | undefined;
}

/**
 * The details of an invoice: the invoice ID that Amazon Web Services Invoicing issued, the billing period that the invoice covers, its
 * due date and due status, its payment terms, and its frequency.
 *
 * @public
 */
export interface InvoiceDetails {
  /**
   * The invoice ID that Amazon Web Services Invoicing issued for the invoice: the document number printed on it, shown in the Amazon Web
   * Services Billing and Cost Management console and returned by the Amazon Web Services Invoicing API as `InvoiceId`. `GetFinancialRecord`
   * and `BatchGetFinancialRecord` also accept it, as `invoiceIdentifier`.
   *
   * @public
   */
  invoiceId: string | undefined;

  /**
   * Whether the invoice is due or past its due date. This member is present only while the invoice's `status` is `OUTSTANDING`. It's absent
   * when the `status` is `PROCESSING`, `SETTLED`, or `CANCELED`. The following values are valid:
   *
   * - `DUE` – The due date hasn't passed.
   * - `PAST_DUE` – The due date has passed, and the invoice is still outstanding.
   *
   * @public
   */
  dueStatus?: DueStatus | undefined;

  /**
   * The billing period the invoice covers: the period of the usage it bills.
   *
   * @public
   */
  billingPeriod: BillingPeriod | undefined;

  /**
   * The calendar date by which the invoice must be paid, as the timestamp of 00:00:00 UTC on that day. The invoice is past due from the
   * following day.
   *
   * @public
   */
  dueDate: Date | undefined;

  /**
   * The payment terms for the invoice, as Amazon Web Services Invoicing issued them, such as `Net30`. The due date follows from these
   * terms. This member is absent when Amazon Web Services Invoicing didn't issue payment terms for the invoice.
   *
   * @public
   */
  paymentTerms?: string | undefined;

  /**
   * Whether the invoice was issued once or as part of a billing cycle. The following values are valid:
   *
   * - `ONE_TIME` – A single invoice that isn't part of a billing cycle.
   * - `RECURRING` – One invoice of a billing cycle, such as your monthly invoice.
   *
   * @public
   */
  invoiceFrequency: InvoiceFrequency | undefined;
}

/**
 * The attributes that exist only for one type of financial record. The populated member matches the record's `type`.
 *
 * @public
 */
export type FinancialRecordDetails =
  | FinancialRecordDetails.CreditMemoDetailsMember
  | FinancialRecordDetails.InvoiceDetailsMember
  | FinancialRecordDetails.$UnknownMember;

/**
 * @public
 */
export namespace FinancialRecordDetails {
  /**
   * The details of an invoice. Populated when `type` is `INVOICE`.
   *
   * @public
   */
  export interface InvoiceDetailsMember {
    invoiceDetails: InvoiceDetails;
    creditMemoDetails?: never;
    $unknown?: never;
  }

  /**
   * The details of a credit memo. Populated when `type` is `CREDIT_MEMO`.
   *
   * @public
   */
  export interface CreditMemoDetailsMember {
    invoiceDetails?: never;
    creditMemoDetails: CreditMemoDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    invoiceDetails?: never;
    creditMemoDetails?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    invoiceDetails: (value: InvoiceDetails) => T;
    creditMemoDetails: (value: CreditMemoDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * An invoice or a credit memo on your account, with the details that are specific to its type.
 *
 * @public
 */
export interface FinancialRecord {
  /**
   * The ID that Amazon Web Services Payments issued for the record, such as `INV-5364-6253-7364-1342`. To retrieve the record again, pass
   * this value to `GetFinancialRecord` or `BatchGetFinancialRecord` as `identifier`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The type of the financial record. The populated member of `details` matches this type. The following values are valid:
   *
   * - `INVOICE` – An invoice: a bill from Amazon Web Services. Payments and credit memos applied to the invoice settle it.
   * - `CREDIT_MEMO` – A credit memo: a credit issued to your account, for example for a billing correction or a service credit. Applying it
   *   to one or more invoices settles it.
   *
   * @public
   */
  type: FinancialRecordType | undefined;

  /**
   * The Amazon Web Services business unit that issued the record: its merchant of record and its line of business.
   *
   * @public
   */
  businessUnit: BusinessUnit | undefined;

  /**
   * The total amount of the financial record, in the currency that the record was issued in. The amount doesn't change as the record is
   * settled. `balances` shows how much of it is in each settlement state.
   *
   * @public
   */
  amount: CurrencyAmount | undefined;

  /**
   * How much of `amount` is outstanding, processing, settled, and canceled.
   *
   * @public
   */
  balances: Balances | undefined;

  /**
   * Whether the record is open or closed. If you receive a `status` value that you don't recognize, use this member to tell open records
   * from closed ones. The following values are valid:
   *
   * - `OPEN` – Part of the amount is outstanding or processing. The `status` is `OUTSTANDING` or `PROCESSING`.
   * - `CLOSED` – The whole amount is settled or canceled. The `status` is `SETTLED` or `CANCELED`.
   *
   * A `CLOSED` record becomes `OPEN` again if a payment or credit applied to it is reversed. Its `closedAt` is then absent until the record
   * closes again.
   *
   * @public
   */
  settlementStatus: SettlementStatus | undefined;

  /**
   * The settlement stage of the record. The following values are valid:
   *
   * - `OUTSTANDING` – Part of the amount isn't settled, and no settlement is in progress on the record. For an invoice, `dueStatus` shows
   *   whether it's due or past due. The `settlementStatus` is `OPEN`.
   * - `PROCESSING` – A settlement of part or all of the amount is in progress, for example a payment that's submitted but not yet
   *   confirmed. `PROCESSING` takes precedence over `OUTSTANDING`: while any part of the amount is processing, the status is `PROCESSING`,
   *   even if another part is still outstanding. The `settlementStatus` is `OPEN`.
   * - `SETTLED` – The whole amount is settled. The `settlementStatus` is `CLOSED`.
   * - `CANCELED` – The record is canceled. The part of the amount that wasn't settled isn't collected or applied. The `settlementStatus` is
   *   `CLOSED`.
   *
   * @public
   */
  status: FinancialRecordStatus | undefined;

  /**
   * The date and time, in UTC, when this record was issued.
   *
   * @public
   */
  issuedAt: Date | undefined;

  /**
   * The date and time, in UTC, when the record was last closed, that is, when its `status` last became `SETTLED` or `CANCELED`. This member
   * is absent while the `settlementStatus` is `OPEN`, including after a closed record reopens.
   *
   * @public
   */
  closedAt?: Date | undefined;

  /**
   * The attributes that exist only for the record's type. The populated member matches `type`: `invoiceDetails` for an `INVOICE`,
   * `creditMemoDetails` for a `CREDIT_MEMO`.
   *
   * @public
   */
  details: FinancialRecordDetails | undefined;
}

/**
 * @public
 */
export interface BatchGetFinancialRecordResponse {
  /**
   * The financial records that the operation retrieved, in no particular order. This list contains fewer records than you requested when
   * `errors` names one or more keys.
   *
   * @public
   */
  financialRecords: FinancialRecord[] | undefined;

  /**
   * The errors for the records that the operation couldn't retrieve, one for each record, with the key as you requested it and the reason.
   * This list is empty when the operation retrieved every record.
   *
   * @public
   */
  errors: FinancialRecordError[] | undefined;
}

/**
 * A request member that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the request member that failed validation. For a member nested inside another member, the name is a path from the request
   * root, with the segments separated by periods.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of why this member failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface GetAccountBalanceRequest {
  /**
   * The balance to retrieve. You can specify only one balance type in a single request. Each balance adds up the `outstanding` balance of
   * the records that have the status `OUTSTANDING`. A record that is `PROCESSING`, `SETTLED`, or `CANCELED` isn't included, even when part
   * of its amount is outstanding. The following values are valid:
   *
   * - `INVOICES_DUE` – The outstanding balance of your `OUTSTANDING` invoices that aren't past their due date, where `dueStatus` is `DUE`.
   * - `INVOICES_PAST_DUE` – The outstanding balance of your `OUTSTANDING` invoices that are past their due date, where `dueStatus` is
   *   `PAST_DUE`.
   * - `OUTSTANDING_CREDIT_MEMOS` – The outstanding balance of your `OUTSTANDING` credit memos: the credit that isn't yet applied to an
   *   invoice.
   *
   * @public
   */
  balanceType: BalanceType | undefined;

  /**
   * The pagination token from the `nextToken` of the previous response. Omit it to get the first page. Tokens expire. If the token is
   * malformed or expired, or doesn't match the original request, the request fails with `ValidationException` and the reason
   * `INVALID_PAGINATION_TOKEN`. In that case, start again from the first page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 100. A page can contain fewer results even when more remain. Use
   * `nextToken` to find out whether more results are available.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface GetAccountBalanceResponse {
  /**
   * The balance, as one amount for each merchant of record and currency. This list is empty when your account has nothing in the requested
   * balance.
   *
   * @public
   */
  accountBalances: AccountBalance[] | undefined;

  /**
   * The pagination token that indicates the next set of results to retrieve. This value is absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetFinancialRecordRequest {
  /**
   * The ID that Amazon Web Services Payments issued for the financial record, as returned in `id`.
   *
   * @public
   */
  identifier?: string | undefined;

  /**
   * The invoice ID that Amazon Web Services Invoicing issued for an invoice or a credit memo. The operation returns the record that has
   * this invoice ID.
   *
   * @public
   */
  invoiceIdentifier?: string | undefined;
}

/**
 * @public
 */
export interface GetFinancialRecordResponse {
  /**
   * The requested financial record.
   *
   * @public
   */
  financialRecord: FinancialRecord | undefined;
}

/**
 * @public
 */
export interface GetPaymentInstrumentRequest {
  /**
   * The instrument to retrieve. Specify one of the following:
   *
   * - The Amazon Resource Name (ARN) of the instrument, as `ListPaymentInstruments` returns in `arn`. The ARN must be for an instrument on
   *   your account.
   * - The ID of the instrument, as `ListPaymentInstruments` returns in `id`.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * The details of a card payment instrument.
 *
 * @public
 */
export interface Card {
  /**
   * The network the card runs on.
   *
   * @public
   */
  brand?: CardBrand | undefined;

  /**
   * The last four digits of the card number.
   *
   * @public
   */
  last4: string | undefined;

  /**
   * The calendar month that the card expires in.
   *
   * @public
   */
  expirationMonth?: number | undefined;

  /**
   * The calendar year that the card expires in.
   *
   * @public
   */
  expirationYear?: number | undefined;

  /**
   * Whether the card is a credit card or a debit card.
   *
   * @public
   */
  cardType?: CardType | undefined;

  /**
   * The bank that issued the card.
   *
   * @public
   */
  issuingBank?: string | undefined;

  /**
   * The country of the bank that issued the card.
   *
   * @public
   */
  issuerCountry?: string | undefined;
}

/**
 * The details of a China bank redirect instrument. A retail instrument is registered with one bank and carries that bank's code. A
 * corporate instrument isn't registered with a bank.
 *
 * @public
 */
export interface CnBankRedirect {
  /**
   * The code of the bank that the instrument is registered with. This member is present only for retail instruments.
   *
   * @public
   */
  bankCode?: string | undefined;
}

/**
 * The details of an India net banking instrument. The instrument is registered with one bank.
 *
 * @public
 */
export interface InNetBanking {
  /**
   * The code of the bank that the instrument is registered with.
   *
   * @public
   */
  bankCode: string | undefined;

  /**
   * The name of the bank that the instrument is registered with.
   *
   * @public
   */
  bankName?: string | undefined;
}

/**
 * The details of a bank account that is debited over Single Euro Payments Area (SEPA) Direct Debit.
 *
 * @public
 */
export interface SepaBankAccount {
  /**
   * The last one to four characters of the account number. This member is absent until your bank provides the account details, for example
   * before you complete authentication with your bank.
   *
   * @public
   */
  accountNumberTail?: string | undefined;

  /**
   * The name on the account.
   *
   * @public
   */
  accountHolderName?: string | undefined;

  /**
   * The bank holding the account.
   *
   * @public
   */
  bankName?: string | undefined;

  /**
   * Whether the account is a checking account or a savings account.
   *
   * @public
   */
  accountType?: BankAccountType | undefined;
}

/**
 * The details of a bank account that is debited over Bacs Direct Debit.
 *
 * @public
 */
export interface UkBacsBankAccount {
  /**
   * The last one to four characters of the account number. This member is absent until your bank provides the account details, for example
   * before you complete authentication with your bank.
   *
   * @public
   */
  accountNumberTail?: string | undefined;

  /**
   * The name on the account.
   *
   * @public
   */
  accountHolderName?: string | undefined;

  /**
   * The bank holding the account.
   *
   * @public
   */
  bankName?: string | undefined;

  /**
   * Whether the account is a checking account or a savings account.
   *
   * @public
   */
  accountType?: BankAccountType | undefined;
}

/**
 * The details of a Unified Payments Interface (UPI) instrument.
 *
 * @public
 */
export interface Upi {
  /**
   * The name of the UPI app that the instrument is registered with.
   *
   * @public
   */
  appName?: string | undefined;
}

/**
 * The details of a bank account that is debited over Automated Clearing House (ACH).
 *
 * @public
 */
export interface UsAchBankAccount {
  /**
   * The last one to four characters of the account number. This member is absent until your bank provides the account details, for example
   * before you complete authentication with your bank.
   *
   * @public
   */
  accountNumberTail?: string | undefined;

  /**
   * The name on the account.
   *
   * @public
   */
  accountHolderName?: string | undefined;

  /**
   * The bank holding the account.
   *
   * @public
   */
  bankName?: string | undefined;

  /**
   * Whether the account is a checking account or a savings account.
   *
   * @public
   */
  accountType?: BankAccountType | undefined;
}

/**
 * The details that are specific to a payment instrument's payment method.
 *
 * @public
 */
export type PaymentInstrumentDetails =
  | PaymentInstrumentDetails.CardMember
  | PaymentInstrumentDetails.CnBankRedirectMember
  | PaymentInstrumentDetails.InNetBankingMember
  | PaymentInstrumentDetails.SepaBankAccountMember
  | PaymentInstrumentDetails.UkBacsBankAccountMember
  | PaymentInstrumentDetails.UpiMember
  | PaymentInstrumentDetails.UsAchBankAccountMember
  | PaymentInstrumentDetails.$UnknownMember;

/**
 * @public
 */
export namespace PaymentInstrumentDetails {
  /**
   * The details of a card payment instrument.
   *
   * @public
   */
  export interface CardMember {
    card: Card;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of a bank account that is debited over Automated Clearing House (ACH).
   *
   * @public
   */
  export interface UsAchBankAccountMember {
    card?: never;
    usAchBankAccount: UsAchBankAccount;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of a bank account that is debited over Single Euro Payments Area (SEPA) Direct Debit.
   *
   * @public
   */
  export interface SepaBankAccountMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount: SepaBankAccount;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of a bank account that is debited over Bacs Direct Debit.
   *
   * @public
   */
  export interface UkBacsBankAccountMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount: UkBacsBankAccount;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of an India net banking instrument.
   *
   * @public
   */
  export interface InNetBankingMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking: InNetBanking;
    cnBankRedirect?: never;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of a China bank redirect instrument.
   *
   * @public
   */
  export interface CnBankRedirectMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect: CnBankRedirect;
    upi?: never;
    $unknown?: never;
  }

  /**
   * The details of a Unified Payments Interface (UPI) instrument.
   *
   * @public
   */
  export interface UpiMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi: Upi;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    card?: never;
    usAchBankAccount?: never;
    sepaBankAccount?: never;
    ukBacsBankAccount?: never;
    inNetBanking?: never;
    cnBankRedirect?: never;
    upi?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    card: (value: Card) => T;
    usAchBankAccount: (value: UsAchBankAccount) => T;
    sepaBankAccount: (value: SepaBankAccount) => T;
    ukBacsBankAccount: (value: UkBacsBankAccount) => T;
    inNetBanking: (value: InNetBanking) => T;
    cnBankRedirect: (value: CnBankRedirect) => T;
    upi: (value: Upi) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A payment instrument on your account, such as a card or a bank account.
 *
 * @public
 */
export interface PaymentInstrument {
  /**
   * The Amazon Resource Name (ARN) of the instrument. To allow or deny `GetPaymentInstrument` for this instrument, use the ARN in the
   * `Resource` element of an Amazon Web Services Identity and Access Management (IAM) policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The payment method of the instrument. The following values are valid:
   *
   * - `CARD` – A credit or debit card.
   * - `US_ACH_BANK_ACCOUNT` – A US bank account debited over Automated Clearing House (ACH).
   * - `SEPA_BANK_ACCOUNT` – A bank account debited over Single Euro Payments Area (SEPA) Direct Debit.
   * - `UK_BACS_BANK_ACCOUNT` – A UK bank account debited over Bacs Direct Debit.
   * - `IN_NET_BANKING` – India net banking. You authorize each payment on your bank's website.
   * - `CN_BANK_REDIRECT` – China bank redirect. You authorize each payment on your bank's website.
   * - `UPI` – Unified Payments Interface, the India real-time payment system.
   * - `PIX` – Pix, the Brazilian Central Bank instant payment system.
   * - `PAY_BY_INVOICE` – Pay by invoice. You pay each invoice yourself, for example by bank transfer, instead of Amazon Web Services
   *   collecting payment from a card or a bank account.
   *
   * @public
   */
  paymentMethod: PaymentMethod | undefined;

  /**
   * The current status of the instrument. The following values are valid:
   *
   * - `ACTIVE` – The instrument is set up, and Amazon Web Services can use it for payments. `ACTIVE` doesn't confirm that the instrument is
   *   verified or that a payment with it will succeed. You don't need to take action.
   * - `INVALID` – Amazon Web Services can't use the instrument for payments, for example because its Direct Debit or UPI mandate is no
   *   longer valid. This status is permanent. The instrument doesn't return to `ACTIVE`. To pay with this payment method again, add a new
   *   payment instrument.
   * - `PENDING_SETUP` – The instrument needs an action from you before Amazon Web Services can use it, such as resuming a paused UPI
   *   mandate in your UPI app. Amazon Web Services doesn't use the instrument for payments until you complete that action.
   * - `SETUP_IN_PROGRESS` – You completed the setup steps, and setup of the instrument is in progress, for example while a Direct Debit or
   *   UPI mandate waits for confirmation. Amazon Web Services doesn't use the instrument for payments until setup is complete. You don't
   *   need to take action.
   *
   * @public
   */
  status: PaymentInstrumentStatus | undefined;

  /**
   * The details that are specific to the instrument's payment method. This member is absent for a payment method that has no additional
   * details.
   *
   * @public
   */
  details?: PaymentInstrumentDetails | undefined;

  /**
   * The date and time, in UTC, when the instrument was registered.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time, in UTC, when the instrument was last changed.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPaymentInstrumentResponse {
  /**
   * The payment instrument, including the details that are specific to its payment method.
   *
   * @public
   */
  paymentInstrument: PaymentInstrument | undefined;
}

/**
 * @public
 */
export interface ListFinancialRecordsRequest {
  /**
   * The financial record types to return. The following values are valid:
   *
   * - `INVOICE` – An invoice: a bill from Amazon Web Services. Payments and credit memos applied to the invoice settle it.
   * - `CREDIT_MEMO` – A credit memo: a credit issued to your account, for example for a billing correction or a service credit. Applying it
   *   to one or more invoices settles it.
   *
   * @public
   */
  types: FinancialRecordType[] | undefined;

  /**
   * The settlement statuses to filter by. `OPEN` returns records whose `status` is `OUTSTANDING` or `PROCESSING`. `CLOSED` returns records
   * whose `status` is `SETTLED` or `CANCELED`. When you omit this member, the operation returns records with both settlement statuses.
   *
   * @public
   */
  settlementStatuses?: SettlementStatus[] | undefined;

  /**
   * The earliest date and time to return records for, inclusive. The operation returns the records that were issued at or after this time.
   *
   * @public
   */
  issuedAfter?: Date | undefined;

  /**
   * The latest date and time to return records for, exclusive. The operation returns the records that were issued before this time. When
   * you specify both `issuedAfter` and `issuedBefore`, `issuedBefore` must be later than `issuedAfter`.
   *
   * @public
   */
  issuedBefore?: Date | undefined;

  /**
   * The field to sort the results by. The default is `ISSUED_AT`, the date and time when the record was issued.
   *
   * @public
   */
  sortBy?: FinancialRecordSortField | undefined;

  /**
   * The order to sort the results in. The default is `DESCENDING`, which returns the newest records first. `ASCENDING` returns the oldest
   * records first.
   *
   * @public
   */
  sortOrder?: SortOrder | undefined;

  /**
   * The pagination token from the `nextToken` of the previous response. Omit it to get the first page. Tokens expire. If the token is
   * malformed or expired, or doesn't match the original request, the request fails with `ValidationException` and the reason
   * `INVALID_PAGINATION_TOKEN`. In that case, start again from the first page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 100. A page can contain fewer results even when more remain. Use
   * `nextToken` to find out whether more results are available.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A financial record as `ListFinancialRecords` returns it, without the details that are specific to its type. To get the full record, use
 * `GetFinancialRecord` or `BatchGetFinancialRecord`.
 *
 * @public
 */
export interface FinancialRecordSummary {
  /**
   * The ID that Amazon Web Services Payments issued for the record. To retrieve the full record, pass this value to `GetFinancialRecord` or
   * `BatchGetFinancialRecord` as `identifier`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The type of the financial record. On the full record, the populated member of `details` matches this type. The following values are
   * valid:
   *
   * - `INVOICE` – An invoice: a bill from Amazon Web Services. Payments and credit memos applied to the invoice settle it.
   * - `CREDIT_MEMO` – A credit memo: a credit issued to your account, for example for a billing correction or a service credit. Applying it
   *   to one or more invoices settles it.
   *
   * @public
   */
  type: FinancialRecordType | undefined;

  /**
   * The Amazon Web Services business unit that issued the record: its merchant of record and its line of business.
   *
   * @public
   */
  businessUnit: BusinessUnit | undefined;

  /**
   * The total amount of the financial record, in the currency that the record was issued in. The amount doesn't change as the record is
   * settled. `balances` shows how much of it is in each settlement state.
   *
   * @public
   */
  amount: CurrencyAmount | undefined;

  /**
   * How much of `amount` is outstanding, processing, settled, and canceled.
   *
   * @public
   */
  balances: Balances | undefined;

  /**
   * Whether the record is open or closed. If you receive a `status` value that you don't recognize, use this member to tell open records
   * from closed ones. The following values are valid:
   *
   * - `OPEN` – Part of the amount is outstanding or processing. The `status` is `OUTSTANDING` or `PROCESSING`.
   * - `CLOSED` – The whole amount is settled or canceled. The `status` is `SETTLED` or `CANCELED`.
   *
   * A `CLOSED` record becomes `OPEN` again if a payment or credit applied to it is reversed. Its `closedAt` is then absent until the record
   * closes again.
   *
   * @public
   */
  settlementStatus: SettlementStatus | undefined;

  /**
   * The settlement stage of the record. The following values are valid:
   *
   * - `OUTSTANDING` – Part of the amount isn't settled, and no settlement is in progress on the record. For an invoice, `dueStatus` shows
   *   whether it's due or past due. The `settlementStatus` is `OPEN`.
   * - `PROCESSING` – A settlement of part or all of the amount is in progress, for example a payment that's submitted but not yet
   *   confirmed. `PROCESSING` takes precedence over `OUTSTANDING`: while any part of the amount is processing, the status is `PROCESSING`,
   *   even if another part is still outstanding. The `settlementStatus` is `OPEN`.
   * - `SETTLED` – The whole amount is settled. The `settlementStatus` is `CLOSED`.
   * - `CANCELED` – The record is canceled. The part of the amount that wasn't settled isn't collected or applied. The `settlementStatus` is
   *   `CLOSED`.
   *
   * @public
   */
  status: FinancialRecordStatus | undefined;

  /**
   * The date and time, in UTC, when this record was issued.
   *
   * @public
   */
  issuedAt: Date | undefined;

  /**
   * The date and time, in UTC, when the record was last closed, that is, when its `status` last became `SETTLED` or `CANCELED`. This member
   * is absent while the `settlementStatus` is `OPEN`, including after a closed record reopens.
   *
   * @public
   */
  closedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListFinancialRecordsResponse {
  /**
   * The financial record summaries that match your filters, in the requested order. This list is empty when no record matches.
   *
   * @public
   */
  financialRecordSummaries: FinancialRecordSummary[] | undefined;

  /**
   * The pagination token that indicates the next set of results to retrieve. This value is absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPaymentInstrumentsRequest {
  /**
   * The pagination token from the `nextToken` of the previous response. Omit it to get the first page. Tokens expire. If the token is
   * malformed or expired, or doesn't match the original request, the request fails with `ValidationException` and the reason
   * `INVALID_PAGINATION_TOKEN`. In that case, start again from the first page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of payment instruments to return in one page. The default is 25. A page can contain fewer payment instruments even
   * when more remain. Use `nextToken` to find out whether more payment instruments are available.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A payment instrument as it appears in `ListPaymentInstruments`. Call `GetPaymentInstrument` for the full instrument, including the
 * details specific to its payment method such as a card's last four digits and expiration.
 *
 * @public
 */
export interface PaymentInstrumentSummary {
  /**
   * The ID of the instrument, unique within your account. It's the last segment of the instrument's ARN.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the instrument. To allow or deny `GetPaymentInstrument` for this instrument, use the ARN in the
   * `Resource` element of an Amazon Web Services Identity and Access Management (IAM) policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The payment method of the instrument. The following values are valid:
   *
   * - `CARD` – A credit or debit card.
   * - `US_ACH_BANK_ACCOUNT` – A US bank account debited over Automated Clearing House (ACH).
   * - `SEPA_BANK_ACCOUNT` – A bank account debited over Single Euro Payments Area (SEPA) Direct Debit.
   * - `UK_BACS_BANK_ACCOUNT` – A UK bank account debited over Bacs Direct Debit.
   * - `IN_NET_BANKING` – India net banking. You authorize each payment on your bank's website.
   * - `CN_BANK_REDIRECT` – China bank redirect. You authorize each payment on your bank's website.
   * - `UPI` – Unified Payments Interface, the India real-time payment system.
   * - `PIX` – Pix, the Brazilian Central Bank instant payment system.
   * - `PAY_BY_INVOICE` – Pay by invoice. You pay each invoice yourself, for example by bank transfer, instead of Amazon Web Services
   *   collecting payment from a card or a bank account.
   *
   * @public
   */
  paymentMethod: PaymentMethod | undefined;

  /**
   * The current status of the instrument. The following values are valid:
   *
   * - `ACTIVE` – The instrument is set up, and Amazon Web Services can use it for payments. `ACTIVE` doesn't confirm that the instrument is
   *   verified or that a payment with it will succeed. You don't need to take action.
   * - `INVALID` – Amazon Web Services can't use the instrument for payments, for example because its Direct Debit or UPI mandate is no
   *   longer valid. This status is permanent. The instrument doesn't return to `ACTIVE`. To pay with this payment method again, add a new
   *   payment instrument.
   * - `PENDING_SETUP` – The instrument needs an action from you before Amazon Web Services can use it, such as resuming a paused UPI
   *   mandate in your UPI app. Amazon Web Services doesn't use the instrument for payments until you complete that action.
   * - `SETUP_IN_PROGRESS` – You completed the setup steps, and setup of the instrument is in progress, for example while a Direct Debit or
   *   UPI mandate waits for confirmation. Amazon Web Services doesn't use the instrument for payments until setup is complete. You don't
   *   need to take action.
   *
   * @public
   */
  status: PaymentInstrumentStatus | undefined;

  /**
   * The date and time, in UTC, when the instrument was registered.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time, in UTC, when the instrument was last changed.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListPaymentInstrumentsResponse {
  /**
   * The payment instruments on your account, one summary for each instrument. This list is empty when your account has no payment
   * instruments.
   *
   * @public
   */
  paymentInstrumentSummaries: PaymentInstrumentSummary[] | undefined;

  /**
   * The pagination token that indicates the next set of results to retrieve. This value is absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}
