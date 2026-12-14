# Hosting options for about 5 small WordPress sites

Status: plan (docs only). Hosting is Marcos's open decision. Nothing is chosen here.

**Summary.** For 5 small WordPress sites run as a care-plan business, a managed multi-site plan costs about $115 a month (about $96 billed yearly) for all 5 sites, and it leaves the server work to the host. A VPS with the `wp` Docker stack costs about $12 to $24 a month, but Marcos then runs the backups, updates, uptime and security for every site.

**Decided (2026-12-09, Marcos): option C, a VPS with the `wp` Docker stack behind Cloudflare, on Kamatera, "for now".** Section 6 below is superseded for the host choice; its managed-hosting numbers stay as the comparison. Server setup: [devops/server-setup-and-new-site.md](../devops/server-setup-and-new-site.md). Cloudflare: [devops/cloudflare.md](../devops/cloudflare.md). Conflict C1 in [devops/hosting-and-site-move.md](../devops/hosting-and-site-move.md) is resolved by this line.

**Give to: Marcos.** Decide the host (section 6). Until it is written in the site's row in [SITES.md](../SITES.md), no site is built for launch.

---

## 1. The question

- Where do 5 small WordPress sites run, live, for paying care-plan clients?
- Which option keeps the devops work (see [roles/devops.md](../roles/devops.md)) small enough for one person?

## 2. What the care plan has to cover

From the business plan (the 2026-11-09 draft, in project memory): a productized service, a site build plus a monthly care plan with hosting bundled, at about $79 to $199 a month. Hosting alone is not sold, and no email hosting is sold. That range is the budget for hosting, backups, updates and support combined. Check it against the business plan before it is used as a price.

## 3. Options

| # | Option | What it is | Who runs the server |
|---|---|---|---|
| A | Managed WordPress, per site | One plan per site (single-site plans) | The host |
| B | Managed WordPress, multi-site package | One plan that covers 5 sites with a shared visit and storage limit | The host |
| C | VPS with the `wp` Docker stack | One server (Linux) running the stack that already exists for `wp.localhost`, serving all 5 sites | Marcos, with devops |
| D | Other managed hosts (WP Engine, Pressable, Rocket.net, Cloudways) | Managed WordPress | The host. **Not priced here: the WP Engine pricing page did not load on 2026-12-07, and the others were not checked. Price them before choosing.** |

## 4. Costs (fetched 2026-12-07; check each page before a purchase)

All USD, before tax, unless marked. Figures are the list prices on each page as fetched.

### Option A and B: managed WordPress

Source: https://kinsta.com/pricing/ (fetched 2026-12-07, stored copy 15:00 UTC).

| Plan | Price, monthly | Price, yearly (per month) | Sites | Visits per month | Storage | CDN | Notes |
|---|---|---|---|---|---|---|---|
| Single 20GB | $35 | $30 | 1 | not listed for this plan | 10 GB | 125 GB | 20 GB server bandwidth |
| Single 35k | $35 | $30 | 1 | 35,000 | 10 GB | 125 GB | |
| WP2 | $70 | $59 | 2 | 70,000 | 20 GB | 250 GB | |
| WP5 | $115 | $96 | 5 | 125,000 | 30 GB | 500 GB | The one plan that covers 5 sites |
| WP10 | $225 | $188 | 10 | 315,000 | 40 GB | 750 GB | |

Notes from the same page:
- Backups: 14 days on most Business plans.
- Overage: sites stay online; the host notifies at 80% and 100% of usage, and overage fees apply.
- Migrations: free and unlimited (stated on the page).

**5 sites, option A:** 5 Single plans at $35 = **$175 a month** ($150 a month yearly).
**5 sites, option B:** WP5 at **$115 a month** ($96 a month yearly = $1,152 a year).

### Option C: VPS with the `wp` Docker stack

Source for the VPS prices: https://www.digitalocean.com/pricing/droplets (fetched 2026-12-07, stored copy 08:28 UTC). The table does not say which CPU family it applies to. Treat it as the shared-CPU line.

| Plan | Monthly | vCPU | RAM | Disk (SSD) | Transfer |
|---|---|---|---|---|---|
| Basic | $12 | 1 | 2 GiB | 50 GiB | 2,000 GiB |
| Basic | $24 | 2 | 4 GiB | 80 GiB | 4,000 GiB |
| Basic | $48 | 4 | 8 GiB | 160 GiB | 5,000 GiB |

Hetzner was also checked (https://www.hetzner.com/cloud, fetched 2026-12-07, stored copy 06:40 UTC). It lists shared plans "starting from" €5.49 a month and €5.99 a month, and a dedicated-vCPU plan "starting from" €36.99 a month, all before VAT. The page did not give the specs, so Hetzner's plan size for 5 small sites is **not confirmed**. Do not compare it with the DigitalOcean rows until its specs are read.

**Add to every VPS option:** backups stored off the server (a storage plan or object storage, not priced here), a domain-level CDN or firewall if used (not priced here), and Marcos's time. Time is the real cost, see section 5.

**5 sites, option C (DigitalOcean 4 GiB, 2 vCPU):** **$24 a month** ($288 a year) before backup storage.

## 5. What each option moves onto Marcos

| Job (see devops.md) | Option A or B (managed) | Option C (VPS) |
|---|---|---|
| Server patching, PHP version | Host | Marcos |
| Backups, off-server copy, restore test | Host runs nightly backups (14 days on Business plans); Marcos still does the restore test | Marcos, all of it |
| Uptime and alerts | Marcos sets up an external check (the host may add its own) | Marcos |
| TLS renewal | Host | Marcos (or the host's panel) |
| Security hardening (firewall, SSH keys, database not public) | Host | Marcos |
| WordPress and plugin updates | Marcos (per site, devops section 8) | Marcos |
| Staging for each site | Host may include one per site; check the plan | Marcos builds it |
| Capacity | Plan limits, with overage fees | Marcos, when the server is full |

**Logic check.** The VPS costs about $24 a month against $115 for the managed plan, a $91 difference. That is only a saving if Marcos's time on the table above costs less than $91 a month. For 5 sites with a monthly update, a restore test every 3 months, and alerts to answer, the time is more than that. So option C is cheaper in cash and more expensive in Marcos's hours. The business plan sells hosting inside a $79 to $199 care plan, so per site the managed plan costs about $23 a month ($115 divided by 5), which fits that range with room left. A VPS cost of about $5 a site leaves most of the fee to pay for Marcos's time.

## 6. Recommendation

**Recommend option B (managed multi-site, the WP5-class plan) for the first 5 sites.**

Reasons:
1. It covers all 5 sites for $115 a month, inside the business plan's care-plan price.
2. The host runs the server, its security and its nightly backups, which removes the most work from devops.
3. The Marccent stack is WordPress plugins and a theme, so it runs on a managed WordPress host without a custom server. (Check this on the chosen host before launch: the plugins may need an allowed PHP version, and some hosts block Docker-only setups. Not checked here.)
4. Moving later is possible: the sites are WordPress, so a move to a VPS is a migration, which is already a service the business offers.

**Revisit when:** there are more than about 10 sites, or the managed plan's visit or storage limit is reached, or the monthly hosting cost passes about $200 (the $200 is this plan's proposal, not a standard; Marcos may change it). At that point option C may be cheaper, and only if Marcos has a tested restore and an update routine running.

**Do not choose option C now** unless Marcos wants to run servers as part of the business. It is a different job from building sites, and the devops role does not yet cover it.

## 7. Decision for Marcos

| Question | Options | Recommendation |
|---|---|---|
| Which host for the first 5 sites? | B: managed multi-site (WP5-class, $115 a month, $96 yearly). A: one managed plan per site ($175 a month). C: VPS with the `wp` Docker stack ($24 a month, plus backup storage and Marcos's time). D: price WP Engine, Pressable, Rocket.net or Cloudways first. | **B.** It fits the care-plan price, and the host carries the server work. |

Once decided, write the host in the site's row in SITES.md, and tell Code in marccent-theme's docs what the chosen host needs (none is needed for the theme itself).

## 8. Not verified

- WP Engine pricing (page did not load on 2026-12-07).
- Pressable, Rocket.net and Cloudways prices.
- Hetzner plan specs (page gave prices only).
- Whether the `wp` Docker stack can run on each managed host (not checked).
- Backup storage prices (not checked).
- Whether a managed multi-site plan's CDN and visit limits suit each client's traffic (needs the clients' numbers).

## 9. Sources (all fetched 2026-12-07)

- Kinsta plans: https://kinsta.com/pricing/
- DigitalOcean Droplets: https://www.digitalocean.com/pricing/droplets
- Hetzner Cloud: https://www.hetzner.com/cloud
- WordPress 7.1 server requirements (PHP, MySQL, MariaDB): https://make.wordpress.org/hosting/handbook/compatibility/version/7-1/
- Business plan (project memory, 2026-11-09 draft): the care-plan price range is from that draft and has not been re-checked against the current plan.
