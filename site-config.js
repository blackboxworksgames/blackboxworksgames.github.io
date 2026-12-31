// ============================================================================
//  THE TWO LINES YOU EDIT. Every demo button and the waitlist form read these.
// ============================================================================
const DEMO_URL     = "https://blackboxworksgames.itch.io/reconquest";          // <- itch.io page
const WAITLIST_URL = "https://formspree.io/f/xrpkdywa";                        // <- RECONQUEST Steam Waitlist (Formspree)

document.querySelectorAll("[data-demo-link]").forEach((a) => { a.href = DEMO_URL; });

const waitlist = document.getElementById("waitlist-form");
if (waitlist) {
  const note = document.getElementById("waitlist-note");
  const button = waitlist.querySelector("button");
  const say = (text, kind) => { note.textContent = text; note.className = "waitlist-note " + kind; };
  waitlist.action = WAITLIST_URL;

  waitlist.addEventListener("submit", async (event) => {
    // Not connected yet: never pretend an address was saved.
    if (WAITLIST_URL.includes("YOUR_")) {
      event.preventDefault();
      say("Email signup isn't open yet. Join our Discord and you'll get the same alert.", "bad");
      return;
    }
    // Formspree answers in place. Any other provider gets a normal form post.
    if (!WAITLIST_URL.startsWith("https://formspree.io/")) return;
    event.preventDefault();
    button.disabled = true;
    say("Sending…", "");
    try {
      const reply = await fetch(WAITLIST_URL, {
        method: "POST", body: new FormData(waitlist), headers: { Accept: "application/json" },
      });
      if (!reply.ok) throw new Error(String(reply.status));
      waitlist.reset();
      say("You're on the list. One email, the hour Steam wishlists open.", "good");
    } catch (error) {
      say("That didn't go through. Please try again, or join our Discord for the same alert.", "bad");
    }
    button.disabled = false;
  });
}
