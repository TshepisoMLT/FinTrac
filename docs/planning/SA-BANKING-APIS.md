# South African banking APIs

**Status:** Decision required. Landscape review, not a selected provider.  
**Date:** 2026-11-29  
**Scope:** Account information for FinTrac. Not legal advice.

## Why this exists

Discovery lists Capitec, FNB, Standard Bank, Absa, Nedbank, and TymeBank as priority banks for a future connection. This note records what a third-party website can actually read in 2026, so bank sync is not designed against a UK-style open-banking assumption.

The working MVP draft excludes automatic bank connections. See [../product/MVP-SPECIFICATION.md](../product/MVP-SPECIFICATION.md).

## Regulatory position

South Africa has no open-banking mandate in force.

- The South African Reserve Bank has consulted on open finance since about 2020 and has preferred study before prescribing a framework.
- The Financial Sector Conduct Authority has consulted on open finance without committing to a start date.
- The Conduct of Financial Institutions Bill is the expected legal base for customer-data-sharing rules. Draft regulations circulated in 2025. Implementation is phased and not in force.
- POPIA applies to personal financial data. Consent-based access has to be explicit. This review is not a compliance opinion.

A separate 2026 SARB direction would let regulated non-banks into parts of the national payment system. That is payments access, not a right to read retail transaction history.

## Do not confuse three products

| Kind | What it returns | FinTrac use |
|---|---|---|
| Pay-by-bank | The customer approves one payment (Stitch Pay by bank, Capitec Pay, Absa Pay, Nedbank Direct EFT, PayShap) | Out of scope. FinTrac must not move money. |
| Account verification (AVS) | Whether a name and account number match | Not a statement. |
| Account information | Balances and transaction history the customer consents to share | The only relevant capability, and the one most banks do not offer publicly. |

## Direct bank access

There is no public API that covers all six priority banks.

| Bank | Can a new app read a customer's transactions? | What exists |
|---|---|---|
| Capitec | No public transaction API as of 2026 | Capitec Pay is in-app payment approval, not history. Largest retail base, weakest direct coverage. |
| FNB | Not self-serve | Partner and corporate integrations: payment initiation, account verification, statement or balance feeds. Accounting feeds exist for contracted partners. |
| Standard Bank | Not self-serve | API Marketplace products include account validation, balance enquiry, and statements management. Access is requested, not open signup for any consumer app. |
| Absa | No self-serve transaction API | Partner integrations. Absa Pay is payments. |
| Nedbank | Closest major-bank developer portal | API Marketplace (OAuth 2.0) includes an Accounts API described for apps reading Nedbank account transactions. Nedbank customers only, and subscription or approval gated. |
| TymeBank | No public transaction API found | PayShap participant. Not an account-information API. |
| Investec | Yes, for the account holder only | Programmable Banking. The customer creates a scoped API key for their own accounts (name, balance, transactions, and optional payments or statements). This is not multi-tenant "connect any Investec customer" OAuth. |

Global aggregators such as Plaid, Tink, and TrueLayer are not a South African retail coverage path. Public coverage trackers show essentially no confirmed SA developer portals behind them.

## Aggregators

One integration across banks means a consent-based intermediary. None of these is an equivalent of a regulated UK account-information provider. Coverage claims must be confirmed in a contract and a sandbox.

### truID

Consent-driven open-finance API aimed at credit and onboarding. Public materials claim South Africa's major banks, transaction history, account information, bank statements (including ePDF and scans), categorisation, and data refresh. Pricing is sales-gated. It is built for lenders and originators more than a consumer budget app. It is still the most relevant established data product to shortlist.

### Stitch

The primary product is payments. Published Pay by bank coverage includes Absa, Capitec, Discovery Bank, FNB, Investec, Nedbank, Standard Bank, and TymeBank. Financial Data is offered with LinkPay for account information, transaction history, and balances, and is positioned for onboarding, verified payments, and balance checks. Do not assume a daily personal-finance feed, credit-card coverage, or a given history depth until Stitch confirms them in writing.

### Banklink

A local transaction-feed product. Its own pages disagree: the features page says FNB, Standard Bank, and Nedbank are live, while a November 2026 guide also claims Capitec, with Absa still coming. Access is described as credential-based: the customer's internet-banking login, encrypted in transit and at rest. That guide also says automated login usually breaches a bank's terms of use, even though there is no statute that bans the technique. Treat coverage as unverified until tested. FinTrac must not become the party that stores internet-banking passwords.

## Recommendation

1. Keep automatic bank connections out of the MVP. CSV import is the only method that covers all six priority banks without a provider contract.
2. Do not build a scraper, and do not accept or store internet-banking passwords.
3. When bank sync is reconsidered, shortlist truID and Stitch Financial Data. Require a written matrix before any build: bank, account types (cheque, savings, credit card), history depth, refresh interval, re-authorisation when access expires, whether the provider ever sees the internet-banking password, data residency, and a POPIA operator agreement.
4. Investec's customer-created read-only key can be a later niche. It is not the multi-bank strategy.
5. Payment rails stay out of product scope.

## Sources checked

- Banklink, "Bank & Open-Finance APIs in South Africa", 17 November 2026, updated 27 November 2026: https://banklink.co.za/resources/bank-api-south-africa
- Banklink features (coverage claims): https://banklink.co.za/features
- Nedbank API Marketplace: https://apim.nedbank.co.za/
- Standard Bank API Marketplace: https://developer.standardbank.com/APIMarketplace/s/apissouthafrica
- Stitch payment methods: https://stitch.money/payment-methods
- Stitch LinkPay and Financial Data note: https://stitch.money/blog/introducing-stitch-linkpay-link-an-account-for-one-click-pay-ins-and-payouts
- truID: https://www.truid.co.za/
- Investec Programmable Banking quick start: https://investec.gitbook.io/programmable-banking-community-wiki/get-started/api-quick-start-guide
- SARB non-bank payments direction (payments, not account data): https://www.ebnet.co.za/no-bank-required-the-sarb-moves-to-open-south-africas-payment-system/

Re-check provider docs before contracting. Bank coverage and product names change without a regulatory mandate to keep them stable.
