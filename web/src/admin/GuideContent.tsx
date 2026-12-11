/** Plain-language guide for the Dear Tamar team. Printable copy: web/docs/ADMIN-GUIDE.md. */
export function GuideContent() {
  return (
    <>
      <h1>How to use the Dear Tamar portal</h1>
      <p>
        This portal is where you change the website. You can’t break the design: colours, fonts and spacing are set
        for you. Take your time, and use <strong>Save draft</strong> whenever you like — nothing goes live until you
        press <strong>Publish</strong>.
      </p>

      <h2>Logging in</h2>
      <ul>
        <li>Go to the website address followed by <code>/admin</code> and sign in with your email and password.</li>
        <li>Forgotten your password? Use “Forgot password?” on the sign-in screen.</li>
        <li>Never share your login. Each person on the team should have their own account (an Admin can add people under <strong>Staff accounts</strong>).</li>
      </ul>

      <h2>Editing a page</h2>
      <ol>
        <li>Open <strong>Pages</strong> and choose the page.</li>
        <li>Each page is made of <strong>sections</strong> (a welcome banner, steps, questions, a form…). Click a section to open it and change the words.</li>
        <li>To move a section, drag it by the handle on its left. To add one, press <strong>Add Section</strong> at the bottom and pick a type.</li>
        <li>Each section has a <strong>background</strong> choice: White, Lilac wash or Navy. Alternate them so the page feels calm.</li>
        <li>Use <strong>Live Preview</strong> (top right) to see the page as visitors will.</li>
        <li>Press <strong>Publish changes</strong> when you’re happy. You can also schedule a time to publish.</li>
      </ol>

      <h2>Drafts and going back</h2>
      <ul>
        <li>Your work is saved as a draft automatically while you type. Visitors only ever see the last published version.</li>
        <li>Made a mistake? Open the <strong>Versions</strong> tab on the page to see and restore an earlier version.</li>
      </ul>

      <h2>Contact details, hours and emergency numbers</h2>
      <p>
        Open <strong>Settings → Contact details &amp; hours</strong>. What you put here appears everywhere on the site.
        Leave a box empty to hide that option (for example, if you stop using WhatsApp). Remove any line that still
        says <code>[PLACEHOLDER]</code> once you have the real detail.
      </p>

      <h2>Messages from the website</h2>
      <ul>
        <li>Only Admins and Caseworkers can see <strong>Messages</strong>. You’ll get an email saying a new message has arrived — the email never includes what the person wrote, for their safety.</li>
        <li>Open the message, and <strong>always check “Safe to leave a message?”</strong> before calling or texting. If it says “No”, do not leave a voicemail or message.</li>
        <li>Change the <strong>status</strong> to “In progress” when someone is handling it, and “Closed” when it’s done. Use <strong>Team notes</strong> for private notes.</li>
      </ul>

      <h2>News and stories</h2>
      <ul>
        <li>Open <strong>News &amp; stories → Create new</strong>. Add a title, a short summary, and the story.</li>
        <li>If a story touches on difficult experiences, add a <strong>content note</strong> (for example “mentions of abuse”). It appears before the story so readers can choose.</li>
        <li>Never publish a survivor’s story, name or photo without their clear, written consent.</li>
      </ul>

      <h2>Images</h2>
      <ul>
        <li>Choose calm, hopeful images — nature, light, water, open skies. Never images of distress or injury.</li>
        <li>Every image needs a short <strong>description</strong> for people who can’t see it, e.g. “Sunlight on a calm river”.</li>
        <li>For sharing previews, the best size is 1200 × 630.</li>
      </ul>

      <h2>Words that help</h2>
      <ul>
        <li>Say “survivor” and “you”. Avoid “victim”.</li>
        <li>Keep it gentle and believing: “when you’re ready”, “at your own pace”, “you decide what happens next”.</li>
        <li>Remember everyone is welcome — women, men, and people of every gender.</li>
      </ul>

      <h2>The “Leave this site” button</h2>
      <p>
        Every page has a button that instantly takes a visitor to an everyday website, in case someone walks in. You can
        change its words and where it goes in <strong>Settings → Menu &amp; quick exit</strong>. Choose an ordinary site
        such as a weather or news page.
      </p>
    </>
  )
}
