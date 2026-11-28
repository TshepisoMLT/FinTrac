# FinTrac visual reference assets

Generated visual references for FinTrac screens. Use these as UI/layout guidance; they are not production-ready assets or source code. Recreate components, typography, spacing, and interactions in the website rather than embedding screenshots as the UI.

## Screen index

| Screen | File | Purpose |
|---:|---|---|
| 01 | `01-welcome.png` | Initial welcome / entry screen |
| 02 | `02-create-account.png` | Registration form, cropped from a paired-screen reference |
| 03 | `03-email-verification.png` | Email OTP verification |
| 04 | `04-sign-in.png` | Sign-in |
| 05 | `05-forgot-password.png` | Request password reset |
| 06 | `06-reset-link-sent.png` | Reset email confirmation |
| 07 | `07-create-new-password.png` | Set a new password |
| 08 | `08-password-changed.png` | Password update confirmation |
| 09 | `09-two-factor-setup.png` | Choose/configure 2FA |
| 10 | `10-authenticator-setup.png` | Authenticator QR/manual setup |
| 11 | `11-backup-codes.png` | Recovery codes |
| 12 | `12-two-factor-enabled.png` | 2FA enabled confirmation |
| 13 | `13-welcome-onboarding.png` | Post-registration onboarding |
| 14 | `14-dashboard.png` | Main financial dashboard |
| 15 | `15-transactions.png` | Transaction list |
| 16 | `16-add-transaction.png` | Manual transaction entry |
| 17 | `17-transaction-review.png` | Pending transaction review |
| 18 | `18-transaction-details.png` | Confirmed transaction details |

## Implementation notes

- FinTrac is being planned as a **responsive website**. These references use mobile/iPhone-style layouts; adapt them for desktop, tablet, and mobile breakpoints.
- The selected brand direction is the geometric navy-and-green abstract mark. Treat logo artwork in screenshots as a reference until a clean vector logo is created.
- `../reference-compositions/welcome-and-create-account-comparison.png` preserves the original paired welcome/registration composition.
- Screen 19 (Edit Transaction) has not yet been generated.
- Names, dates, amounts, transactions, QR codes, and backup codes shown are illustrative placeholders. Never use them as real credentials or financial data. Generate real TOTP secrets and recovery codes securely at runtime.
- Product specifications and approved implementation decisions take precedence over text embedded in mockups.

## Suggested use

Reference the numbered image in implementation tasks and pull requests. Build accessible, responsive, functional components; do not use screenshots as page backgrounds or substitutes for real controls.
