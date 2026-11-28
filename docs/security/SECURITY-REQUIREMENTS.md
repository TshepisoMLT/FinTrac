# Security requirements

**Status: Proposed baseline; detailed threat modelling and professional review required.**

## Identity and access
- Email verification and secure password reset.
- Multi-factor authentication options: TOTP, SMS, email codes, and passkeys.
- Secure session lifecycle, session revocation, and inactivity expiry.
- Trusted-device inventory and remote sign-out.
- Step-up verification for sensitive actions, including security changes, financial exports, and bank account management.
- Progressive lockout after repeated failed attempts, with recovery verification and alerts.
- Recovery methods include verified email, SMS, backup codes, passkeys on trusted devices, and identity verification where necessary.

## Monitoring and protection
Detect suspicious sign-in patterns, notify users, temporarily block high-risk activity where appropriate, and provide a secure account-review process. Define detection thresholds and false-positive handling before implementation.

## Data protection
- TLS for data in transit.
- Encryption at rest for databases, file storage, and backups.
- Controlled encryption-key generation, storage, rotation, and access.
- Least-privilege service and staff access.
- Secure secret management; never commit secrets.
- Avoid logging credentials, full financial records, export passwords, or sensitive tokens.

## Website-specific controls
Translate mobile app-lock/privacy concepts into web session controls. Consider inactivity locking, reauthentication, tab visibility, and browser limitations. Do not claim control over OS-level browser app-switcher snapshots.

## Secure operations
Define secure development lifecycle, dependency scanning, vulnerability response, backup restore tests, incident response, audit retention, and penetration testing before launch.
