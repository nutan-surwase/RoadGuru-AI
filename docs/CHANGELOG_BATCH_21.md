# Batch 21 — Emergency Contact Alert Workflow

## Added
- Added an authenticated endpoint to notify a citizen's saved emergency contacts for a specific SOS event.
- The endpoint verifies that the SOS event belongs to the signed-in citizen before sharing its details.
- Sends an SMS attempt to each saved contact through the existing Fast2SMS integration when configured.
- Includes a Google Maps location link when valid GPS coordinates were recorded; otherwise clearly states GPS is unavailable.
- Sends a Brevo confirmation email to the account owner when Brevo is configured.
- Added an Emergency History action to request contact notifications and a location-map link for geolocated events.
- Reuses existing `FAST2SMS_API_KEY`, `FAST2SMS_SENDER_ID`, `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, and `BREVO_SENDER_NAME` settings. No new provider credentials are introduced.

## Safety and limitations
- This is an alert attempt to saved contacts, not live location tracking and not an emergency-services dispatch integration.
- Provider HTTP acceptance is not proof that an SMS reached a handset. Delivery depends on account approval, DLT/template rules, provider balance, network and recipient number validity.
- Contact phone numbers are sent to the configured SMS provider. Configure provider/data handling appropriately.
- The user must still call India's emergency number 112 for immediate assistance.
