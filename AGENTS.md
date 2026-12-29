<!-- gelato:start -->
## Gelato

This project uses Gelato to catch ways its data could be lost, leaked or changed by the wrong person.

- After changing database tables, API routes, server actions, sign-in or payments, run `npx -y https://www.gelato.host/gelato.tgz checkup`. It only reads, on this computer, and sends nothing.
- It can be wrong. Read the code around each finding first. Fix real ones in what you just wrote. Tell the owner about the rest, and ask before changing older code.
- `npx -y https://www.gelato.host/gelato.tgz status` shows what the check on GitHub found on the main branch.
- Before deleting rows from the live database, or running a migration that drops or empties anything, tell the owner in plain words what would be lost, and wait for a yes. No answer means no.
- Never show the value of a key or password. Say where it is.
- Never run Gelato's `init`, `rotate` or `disconnect`. They use the main database login, so the owner runs them.
<!-- gelato:end -->
