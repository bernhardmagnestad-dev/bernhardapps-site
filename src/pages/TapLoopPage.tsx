import { apps } from "../data/apps";

export function TapLoopPage() {
  const app = apps.find((item) => item.id === "taploop")!;
  return (
    <>
      <section className="section subpage-hero">
        <div>
          <p className="eyebrow">{app.status} · Android</p>
          <h1>{app.name}</h1>
          <p>{app.longDescription}</p>
          <div className="hero-actions">
            <a className="button primary" href={app.privacyUrl}>Privacy Policy</a>
            <a className="button secondary" href={app.supportUrl}>Support</a>
          </div>
        </div>
        <div className="app-detail-media">
          <img className="bombats-hero-image" src={app.iconUrl} alt="" width="320" height="320" />
        </div>
      </section>
      <section className="section legal-page">
        <h2>How gesture controls work</h2>
        <p>
          TapLoop uses Android Accessibility to show its panel and send gestures
          to the app on screen. You choose when to start and stop. Pause manual
          placement to navigate without adding targets.
        </p>
        <p>
          Use TapLoop only where automation is allowed. Stop before changing
          apps or entering sensitive information. TapLoop is still in development
          and is not available for public download.
        </p>
      </section>
    </>
  );
}

export function TapLoopPrivacyPage() {
  return (
    <section className="section legal-page">
      <h1>TapLoop Auto Clicker privacy policy</h1>
      <p>Bernhard Apps • Updated 17 December 2026</p>
      <h2>What TapLoop saves</h2>
      <p>TapLoop works without an account. When you record or place targets, it captures touch positions, swipe endpoints and timing. Your scripts contain these actions, the names you give them, pauses and repeat settings. TapLoop also saves panel preferences and remembers your consent on this device.</p>
      <h2>Android Accessibility Service</h2>
      <p>With your permission, TapLoop displays floating controls and sends taps and swipes to the app on screen. During recording it forwards your gestures. During playback it repeats the sequence you chose. The receiving app can act on these gestures. TapLoop does not read screen text or take screenshots.</p>
      <h2>Your controls</h2>
      <p>You can decline access and still edit scripts. Stop recording and playback before switching apps or entering passwords, payment details or other sensitive information. To revoke access, open Android Settings, select Accessibility and turn off TapLoop gesture controls.</p>
      <h2>Storage and deletion</h2>
      <p>TapLoop keeps scripts and preferences in private app storage until you delete them or clear app data. Delete individual scripts from the main screen. Clearing app storage or uninstalling removes the local copy. Depending on your device settings, Android may back up or restore app data. Manage backups separately in your device or Google account settings. The consent file is excluded from backup.</p>
      <h2>Sharing and Google Play</h2>
      <p>TapLoop does not upload scripts to Bernhard Apps or sell them. It contains no advertising or third-party analytics SDKs. Google Play handles installation and update checks under its own privacy policy. Opening the online policy connects your browser to bernhardapps.com.</p>
      <h2>Contact and privacy requests</h2>
      <p>Email <a href="mailto:support@bernhardapps.com">support@bernhardapps.com</a> for help or to ask about your data. Bernhard Apps uses your email address and message to respond and keeps correspondence only as long as needed to handle the request or meet legal obligations. Do not send passwords or sensitive recordings.</p>
      <div className="link-row"><a href="/taploop">About TapLoop</a><a href="/support">Support</a></div>
    </section>
  );
}
