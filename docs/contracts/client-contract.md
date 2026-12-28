# Client contract (template, draft for review)

Status: draft. Not approved. Not for use with any client until Marcos approves it in writing and a lawyer has checked every CONFIRM item (`docs/roles/business-admin.md` section 5, section 3 item 5).

Source: the 15 clauses in `docs/roles/business-admin.md` section 5. Each numbered heading below is that clause, in the same order.

Rules for this template:
- Every price, period and day count is written as `[VALUE: Marcos to decide]`. No real price or period appears in this draft.
- Every `[CONFIRM: lawyer]` marks a clause a lawyer must check before use. Remove the marker only after the lawyer's answer is written in `docs/roles/business-admin.md` against that item.
- Placeholders in square brackets are filled per client. Do not change a clause for one client without a written note in the client record and Marcos's approval (`business-admin.md` section 5).

---

# Website services agreement

This agreement is made on [DATE OF SIGNATURE] between the parties named in clause 1.

## 1. Parties and dates

1.1 The seller is [SELLER LEGAL NAME: Marcos to decide, after the entity is chosen (`business-admin.md` section 3)], of [SELLER ADDRESS].

1.2 The client is [CLIENT LEGAL BUSINESS NAME], of [CLIENT ADDRESS], represented by [CLIENT SIGNATORY NAME AND TITLE].

1.3 This agreement starts on [START DATE] and continues until ended under clause 10.

## 2. Scope

2.1 The seller will build and deliver the following website for the client: [SCOPE PARAGRAPH: the pages, the offer, the tier and the start date, from Marcos's scope decision].

2.2 Work outside the scope in clause 2.1 is an add-on under clause 5.

## 3. Price and payment

3.1 Setup fee for the website: [VALUE: Marcos to decide] US dollars, one time. Due on signature of this agreement.

3.2 Care plan: [VALUE: Marcos to decide] US dollars a month, for the tier [CARE PLAN TIER]. First charge on [CARE PLAN START DATE].

3.3 Payment is made by autopay through the payment processor the seller names in writing. The processor's terms apply to the payment method. The seller does not store card numbers.

3.4 Each monthly charge is due on the date stated in the invoice, which is [VALUE: Marcos to decide] days after the invoice date. [CONFIRM: lawyer]

3.5 All prices are in US dollars unless the seller states otherwise in writing. [CONFIRM: lawyer, rules for clients in other currencies]

3.6 Taxes: [TAX LINE, IF ANY, AS SET BY THE ACCOUNTANT, `business-admin.md` section 10]. The price shown is the price the client pays, unless a tax line is shown separately.

## 4. Care plan

4.1 The care plan includes: hosting, SSL certificate, backups (frequency as stated in the seller's hosting documents), WordPress and plugin updates, and uptime checks.

4.2 The care plan includes up to [VALUE: Marcos to decide] minutes of edit work a month. Unused minutes do not carry over.

4.3 The care plan does not include: new pages beyond the plan's allowance, new features or design changes, email hosting, or third-party fees (for example a paid plugin the client chooses, or advertising spend). These are add-ons under clause 5.

4.4 The seller does not sell hosting or email hosting on its own. Hosting is provided only as part of a care plan.

4.5 A care plan that is not paid is not supported. The seller may suspend the site only after the notice in clause 11.

## 5. Add-on work

5.1 Work beyond the edit minutes in clause 4.2, or outside the scope in clause 2.1, is charged at [VALUE: Marcos to decide] US dollars an hour, or as a fixed package quoted in writing before the work starts.

5.2 The seller quotes add-on work in writing before it starts. The client approves the quote in writing.

## 6. Client content

6.1 The client keeps all rights to its text, logo, photographs and other content it gives the seller.

6.2 The client confirms that it is allowed to use every photograph, font, logo and other item it gives the seller, and that using them on the website does not infringe anyone else's rights. [CONFIRM: lawyer, client content rights]

6.3 The client gives the seller a licence to use the content only to build, host and operate the client's website.

## 7. Accounts, domain and access

7.1 The client owns its domain name. The client keeps the registrar account, or the domain's owner details, at all times. [CONFIRM: lawyer]

7.2 The client is given administrator access to its website. [CONFIRM: lawyer and devops, which account holds hosting: `docs/roles/devops.md`]

7.3 The account that holds the hosting is [HOSTING ACCOUNT HOLDER: Marcos to decide, `docs/roles/devops.md`]. [CONFIRM: lawyer]

## 8. Plugins and theme

8.1 The Marccent plugins and theme are software licensed under the GNU General Public License, version 2 or later (GPL-2.0-or-later). The seller's licence notices travel with that software.

8.2 The client receives the finished website. The client does not receive exclusive rights to the plugin or theme code, and may use, modify and share that code only as the GPL allows. [CONFIRM: lawyer, GPL wording for the plugins and theme]

8.3 The seller may use the same plugins and theme for other clients. [CONFIRM: lawyer]

## 9. Form entries

9.1 Form entries are kept for [VALUE: Marcos to decide] days after they are received, and are then deleted.

9.2 The client may export its form entries at any time, and the seller will provide them as a CSV file on request.

9.3 Personal data in form entries is handled under clause 14.

## 10. Exit and ending the agreement

10.1 Either party may end this agreement by written notice. The notice period is [VALUE: Marcos to decide] days. The notice must be in writing and is effective on the date stated in the notice or, if none is stated, on the last day of the notice period.

10.2 On ending, the seller sends the client an export within [VALUE: Marcos to decide] days after the final payment is received. The export contains: the site files, a database dump, the media library, and the form entries as a CSV file (`business-admin.md` section 13).

10.3 Any domain or hosting hand-over is made as stated in clause 7.

10.4 The client may cancel the care plan at any time. Cancellation takes effect at the end of the notice period in clause 10.1.

## 11. Late payment and suspension

11.1 If a payment fails, the seller tells the client by email on the same day and retries the payment through the processor.

11.2 If a payment remains unpaid, the seller may suspend the site after [VALUE: Marcos to decide] days' written notice to the client. [CONFIRM: lawyer, notice period before suspension]

11.3 Late payment may carry a late fee of [VALUE: Marcos to decide]. [CONFIRM: lawyer, late payment wording]

## 12. Liability

12.1 The seller's total liability under this agreement is limited to [VALUE: Marcos to decide: cap, for example the amount paid in a stated period]. [CONFIRM: lawyer, liability cap]

12.2 The seller is not liable for lost profits, or for problems caused by third-party services the client chooses. [CONFIRM: lawyer, exclusions]

12.3 Insurance: [INSURANCE WORDING: Marcos to decide after the insurance broker's answer (`business-admin.md` section 11). Do not use this clause until the policy exists.] [CONFIRM: insurance broker]

## 13. Governing law and disputes

13.1 This agreement is governed by the laws of [GOVERNING STATE OR COUNTRY: Marcos to decide]. [CONFIRM: lawyer, governing law]

13.2 Disputes are brought in [PLACE OF DISPUTE: Marcos to decide]. [CONFIRM: lawyer]

## 14. Privacy and data processing

14.1 Each party complies with the data protection law that applies to it.

14.2 The seller stores only the personal data needed for this agreement and for billing, and gives the client its own data on request.

14.3 If the client is in the European Union or the United Kingdom, or its visitors' data is processed under those laws, the parties sign a data processing addendum before any such data is processed. [CONFIRM: lawyer, data processing addendum]

14.4 The seller publishes a privacy notice and terms of service on its business site. [CONFIRM: lawyer]

## 15. Signatures

15.1 Signed for the seller by: ____________________ Name and title: ____________________ Date: ____________

15.2 Signed for the client by: ____________________ Name and title: ____________________ Date: ____________

---

## Use checklist (for Marcos, before any client signs)

- [ ] Every `[VALUE: Marcos to decide]` is replaced with a value Marcos has approved in writing (`business-admin.md` section 3 and section 4).
- [ ] Every `[CONFIRM: ...]` marker is answered by the named professional, and the answer is written in `docs/roles/business-admin.md` against that item.
- [ ] The seller's legal name matches the entity chosen in `business-admin.md` section 3.
- [ ] Clause 14.3 is used only for an EU or UK client, with the addendum signed first.
- [ ] Marcos has approved this template as a whole, in writing.
