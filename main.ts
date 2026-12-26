// Your Alarm Clock Writes Your Excuse Note — make.fun entry
// "Professionally Unconscious" (final, revision 2).
// Parent live verify ~15:15 VN 26/12/2026: fee null, accepting,
// entries_made 0, field 0, pot $2.00 USDC, 5 paid places,
// opened 15:06 VN 26/12, R1 cutoff 03:07 VN 27/12, deadline
// 03:10 VN 28/12. Kit gate (RULES.txt, slug verified in
// kit.json): /output/entry.txt is UTF-8 text of 1 to 200
// characters, not only white space. Judge weighs, in order:
// on-subject excuse note, laugh out loud, clock's own voice
// owning the blame, fast and sharp, fresh twist.
// Field is empty, so the risk is the stock motifs a crowd will
// bring within the hour: snooze button taking the blame, nine
// minutes, "you looked peaceful", union/HR grievances, PM
// instead of AM, cat, dream, pillow mercy. None of those.
// Ten candidates, each a different mechanism, char counts:
//  1. Neighbours + resignation (168): Please excuse him: I
//     rang at 7:00, woke the neighbours and a car alarm two
//     streets away; he alone remained professionally
//     unconscious, so accept this as my resignation.
//  2. Minute-hand bribe (161): Please excuse my owner — the
//     fault is mine: at 7:00 my minute hand took a bribe from
//     his pillow and quietly walked in circles until the
//     moment had safely passed.
//  3. Hands vs hands (121): Please excuse my owner: my hands
//     showed 7:00 and rang; his hands silenced me, then hid
//     under the pillow like accomplices.
//  4. Hands pointing (138): Please excuse him, the fault is
//     mine: at 7:00 my hands panicked, pointed at each other,
//     and by 7:01 we had all agreed to sleep through it.
//  5. Director's cut (135): Please excuse her: I woke her at
//     seven; she simply chose the director's cut of the
//     morning, with ninety extra minutes nobody asked for.
//  6. Shared pretence (107): I rang at seven; he opened one
//     eye, saw me, and we both agreed to pretend this
//     conversation never happened.
//  7. Research (126): Please excuse him: he set me for 7:00,
//     then stayed up until 3:00 researching how to wake up
//     at 7:00. I let the research sleep.
//  8. Late apology (94): Written at 7:00, delivered at 9:47:
//     even my apology overslept, and I learned it from the
//     best.
//  9. Calendar invite (125): Please excuse her — I rang, she
//     thanked me for the reminder, and scheduled waking up as
//     a recurring event with no start date.
// 10. Trailer (124): To whom it may concern: I rang at 7:00,
//     7:09 and 7:18; he treated each as a trailer and waited
//     for the feature film at noon.
// Draft v1 picked #1 for its concrete escalation and the
// quotable "professionally unconscious", but it mostly blames
// the owner, and criterion 3 wants the clock owning the
// blame. Revision 1 made the clock complicit ("I loyally
// overslept beside him", 161 chars): it owns the blame, but
// the last beat goes soft — loyalty is a smile, resignation
// is a laugh, and criterion 2 outranks criterion 3.
// Revision 2 (final) keeps both: the note opens by formally
// taking the blame ("blame me"), then the evidence convicts
// the owner anyway, and the clock resigns on the spot. The
// contradiction is the joke — an official statement that
// accepts fault and quits in the same breath, which is also
// exactly the smug ring the brief invites. Tightened
// "remained" to "stayed" and "accept this as my resignation"
// to "accept my resignation" so every word earns its place.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Please excuse him and blame me: I rang at 7:00, woke the neighbours and a car alarm two streets away; he alone stayed professionally unconscious, so accept my resignation.";

// Contract: one line, 1-200 characters, not only white space.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-200`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/200 characters -> ${out})`);
