# Devops process: initial server setup and installing a new site

Status: process (docs only, 2026-12-09). Written for Marcos to copy command by command. **Nothing here has been run on a server.** Anything not tested is marked **(to confirm)**. Run each step once, in order, and write the result in the server's notes.

Design this follows: [hosting-and-site-move.md](hosting-and-site-move.md), section 1 (one Debian VPS, `wp` Docker stack, Caddy, Cloudflare in front, one shared MariaDB, one PHP-FPM container per site).

Design: [hosting-and-site-move.md](hosting-and-site-move.md). This file is the copy-ready process.

**Give to: Marcos** for: the VPS provider and region, the Cloudflare account, the registrar DNS change, the SSH public key, and the admin password for each site. Marcos never pastes a password or a private key into a chat or a file in the repo.

---

## 0a. Kamatera (decided 2026-12-09, "for now")

Marcos chose Kamatera as the VPS provider. Everything below is to confirm in the Kamatera console; no price is written here.

- **Server size.** Estimate for 20 sites (hosting-and-site-move.md section 2): 4 to 8 GB RAM and 40 to 50 GB disk. Start at **4 vCPU, 8 GB RAM, 100 GB disk** and measure (`free -h`, `df -h /`, `docker stats --no-stream`) after the first 5 sites. Resize in the console if needed (to confirm Kamatera allows resize without a rebuild).
- **Image.** A plain Debian image (current stable, to confirm the name shown in the console). Do not pick a pre-built WordPress or Docker image.
- **Region.** Pick the region nearest to most visitors. Record it in the notes (to confirm the list of regions).
- **SSH key at creation.** Add Marcos's public key in the console when the server is created (to confirm the field is offered). If the console sends a root password by email or shows one, change it on first login, then do step 7 of this doc so password login is off.
- **Firewall.** Kamatera offers a network firewall in the console (to confirm the name and whether it is on by default). Use it as a second layer: allow 22, 80 and 443 only, and allow 80 and 443 only from Cloudflare IP ranges (step 11b). ufw on the server is still the first layer (step 8). Both must agree.
- **Snapshots.** Kamatera snapshots are a whole-server copy kept at Kamatera (to confirm the schedule and the price). A snapshot is **not** an off-server backup for this design: it is the same provider. Nightly dumps and uploads still go to a second provider (R2 is a candidate, Marcos's decision). Take one snapshot after step 19 passes, and label it with the date.
- **IP address.** Kamatera gives a public IPv4 address. Write it in `sites.json` and in `SERVER_IP` (step 1). Check whether the server has IPv6 before using the `ip6tables` lines in step 11b (to confirm).
- **Give to: Marcos** for: the server size and region choice, the snapshot schedule, and the second backup provider.

## 0. Two conflicts to settle before step 9 (read first)

- **C4. Let's Encrypt cannot reach a locked origin.** The design locks ports 80 and 443 to Cloudflare IPs only. Caddy's automatic Let's Encrypt certificates use the HTTP-01 check, which comes from the open internet, so it fails behind that lock. **Fix used here:** Cloudflare Origin CA certificates, with Cloudflare SSL mode **Full (strict)**. Caddy then needs no outside check. Alternative: Let's Encrypt DNS-01 through the Cloudflare API, which needs a Caddy build with the Cloudflare DNS plugin (to confirm). Give to: Marcos (choose; this doc uses Origin CA).
- **C5. Docker bypasses UFW.** Docker writes its own firewall rules for published ports. The UFW rules in step 6 do **not** stop traffic to a port that Docker publishes (for example 80 and 443 for Caddy). The Cloudflare-only rule for 80 and 443 must go in Docker's `DOCKER-USER` chain. Step 11 does that (to confirm on the first server). Until step 11 passes, the origin is open.

---

## 1. Set these variables once in your terminal session (each new shell)

This block only sets names. Replace the values in angle brackets. Do not put passwords here.

```bash
export SERVER_IP="<server-ipv4>"
export DEPLOY_USER="deploy"
export PUB_KEY_FILE="$HOME/.ssh/<your-key>.pub"
```

---

## 2. Log in as root once (from the provider's console or first SSH login)

```bash
ssh root@"$SERVER_IP"
```

---

## 3. Update the system

```bash
apt-get update && apt-get -y full-upgrade
```

---

## 4. Install the base packages

```bash
apt-get -y install sudo ufw fail2ban unattended-upgrades apt-listchanges curl ca-certificates gnupg openssl jq
```

---

## 5. Create the deploy user, with sudo

```bash
adduser --disabled-password --gecos "" "$DEPLOY_USER" && usermod -aG sudo "$DEPLOY_USER"
```

---

## 6. Install your SSH public key for the deploy user (run on the server as root)

Paste the single line of your **public** key (the `.pub` file) in place of `<PASTE PUBLIC KEY LINE>`.

```bash
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh && printf '%s\n' '<PASTE PUBLIC KEY LINE>' > /home/deploy/.ssh/authorized_keys && chown deploy:deploy /home/deploy/.ssh/authorized_keys && chmod 600 /home/deploy/.ssh/authorized_keys
```

**Check before you go on.** From your own computer, in a **second** terminal, log in as deploy. Keep the root session open until this works:

```bash
ssh -i "$HOME/.ssh/<your-key>" "$DEPLOY_USER@$SERVER_IP"
```

---

## 7. SSH: keys only, no root login

```bash
sudo tee /etc/ssh/sshd_config.d/10-hardening.conf >/dev/null <<'SSHEOF'
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
AllowUsers deploy
SSHEOF
```

```bash
sudo sshd -t && sudo systemctl restart ssh
```

**Check:** the output must show `permitrootlogin no` and `passwordauthentication no`.

```bash
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication) '
```

---

## 8. Firewall (UFW): allow SSH first, then web

Allow SSH before enabling the firewall, or you lock yourself out.

```bash
sudo ufw default deny incoming && sudo ufw default allow outgoing && sudo ufw allow 22/tcp && sudo ufw allow 80/tcp && sudo ufw allow 443/tcp && sudo ufw --force enable
```

**Check:** only 22, 80 and 443 are listed.

```bash
sudo ufw status verbose
```

Step 11 replaces the open 80 and 443 rules with the Cloudflare-only rules.

---

## 9. Fail2ban for SSH

```bash
sudo systemctl enable --now fail2ban
```

**Check** (to confirm the jail name on Debian as installed):

```bash
sudo fail2ban-client status sshd
```

---

## 10. Unattended security upgrades

```bash
sudo tee /etc/apt/apt.conf.d/20auto-upgrades >/dev/null <<'APTEOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APTEOF
```

```bash
sudo systemctl enable --now unattended-upgrades && systemctl is-enabled unattended-upgrades
```

**Check:** the last line prints `enabled`. (The security-only origin rule is Debian's default; to confirm on the server with `sudo unattended-upgrade --dry-run --debug | tail -5`.)

---

## 11. Docker, and the Cloudflare-only lock for ports 80 and 443

### 11a. Install Docker from Docker's apt repository (to confirm against docs.docker.com for Debian as installed)

```bash
sudo install -m 0755 -d /etc/apt/keyrings && sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
```

```bash
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/debian $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null
```

```bash
sudo apt-get update && sudo apt-get -y install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

```bash
sudo usermod -aG docker "$DEPLOY_USER"
```

Warning: the `docker` group is root-equivalent. Only the deploy user is in it. Log out and back in for the group to apply.

**Check:** `docker compose version` prints a version, and `docker run --rm hello-world` prints "Hello from Docker!".

### 11b. Cloudflare-only rule for ports 80 and 443 in DOCKER-USER (to confirm on the server)

Download the current Cloudflare IPv4 list (https://www.cloudflare.com/ips-v4 is the source; confirm it is current):

```bash
curl -fsSL https://www.cloudflare.com/ips-v4 -o /tmp/cf-ips-v4.txt && test -s /tmp/cf-ips-v4.txt && wc -l /tmp/cf-ips-v4.txt
```

Write the rules. Only Cloudflare sources may reach ports 80 and 443. The last rule drops the rest:

```bash
sudo iptables -I DOCKER-USER -p tcp -m multiport --dports 80,443 -j DROP && while read -r ip; do sudo iptables -I DOCKER-USER -p tcp -s "$ip" -m multiport --dports 80,443 -j ACCEPT; done < /tmp/cf-ips-v4.txt
```

Make the rules survive a reboot (install the persistence package, then save):

```bash
sudo apt-get -y install iptables-persistent && sudo netfilter-persistent save
```

**Check (to confirm):** from a machine that is **not** behind Cloudflare, this must fail or time out:

```bash
curl -sI --max-time 5 --resolve "<domain>:443:$SERVER_IP" "https://<domain>/"
```

The IPv6 list (https://www.cloudflare.com/ips-v6) needs the same rule with `ip6tables`. Not written here: (to confirm whether the server has IPv6 enabled; if not, skip).

---

## 12. Directory layout

```bash
sudo install -d -o deploy -g deploy /srv/wp /srv/wp/caddy /srv/wp/caddy/sites /srv/wp/caddy/certs /srv/wp/sites /srv/wp/shared /srv/wp/image /srv/backups
```

Layout:

- `/srv/wp/shared/`: shared MariaDB (compose file, `.env`, data volume).
- `/srv/wp/image/`: the shared WordPress image (Dockerfile).
- `/srv/wp/caddy/`: Caddy (compose file, `Caddyfile`, `sites/*.caddy`, `certs/` for Origin CA files).
- `/srv/wp/sites/<domain>/`: one folder per site (compose file, `.env`, WordPress files).
- `/srv/wp/sites.json`: the inventory file (schema below).
- `/srv/backups/`: local staging for backups before they go off-server.

---

## 13. Docker network shared by Caddy, MariaDB and the site containers

```bash
docker network create wp-net
```

---

## 14. Shared MariaDB container

Generate the root password and store it in the server's `.env` file. It is never printed in a chat.

```bash
sudo install -d -m 700 -o deploy -g deploy /srv/wp/shared && printf 'MARIADB_ROOT_PASSWORD=%s\n' "$(openssl rand -base64 32 | tr -d '/+=')" > /srv/wp/shared/.env && chmod 600 /srv/wp/shared/.env
```

Compose file. The image tag is **(to confirm)**: use a MariaDB release that is still supported on the date you run this (devops.md section 3 notes MariaDB 10.6 ended support on 2026-07-06).

```bash
cat > /srv/wp/shared/compose.yml <<'YAMLEOF'
services:
  mariadb:
    image: mariadb:lts
    container_name: wp-mariadb
    restart: unless-stopped
    env_file: .env
    volumes:
      - ./data:/var/lib/mysql
    networks: [wp-net]
networks:
  wp-net:
    external: true
YAMLEOF
```

Start it. No port is published to the host:

```bash
docker compose -f /srv/wp/shared/compose.yml up -d
```

**Check:** the container runs, and no MariaDB port is open to the host.

```bash
docker compose -f /srv/wp/shared/compose.yml ps && sudo ss -ltn | grep -c 3306
```

The last command must print `0`.

---

## 15. Shared WordPress image (PHP-FPM, WP-CLI)

PHP version: **(to confirm)** against each plugin's header and the WordPress requirements page (devops.md section 18). The base tag below is an example.

```bash
cat > /srv/wp/image/Dockerfile <<'DFEOF'
FROM wordpress:php8.3-fpm
RUN curl -fsSL -o /usr/local/bin/wp https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar \
 && chmod +x /usr/local/bin/wp
DFEOF
```

```bash
docker build -t marccent-wp:php8.3 /srv/wp/image
```

**Check:** `docker run --rm marccent-wp:php8.3 wp --info --allow-root | head -3` prints the WP-CLI version.

---

## 16. Caddy: the reverse proxy, with Origin CA certificates

Put the Cloudflare Origin CA certificate and key on the server (Marcos creates them in the Cloudflare dashboard, SSL/TLS, Origin Server, and copies them here). Do not paste the private key in a chat.

```bash
install -m 600 -o deploy -g deploy /dev/null /srv/wp/caddy/certs/origin.key && install -m 644 -o deploy -g deploy /dev/null /srv/wp/caddy/certs/origin.pem
```

Then write the two files with an editor (for example `nano /srv/wp/caddy/certs/origin.pem`). Cloudflare SSL mode must be **Full (strict)** for every zone.

Caddyfile. It imports one file per site:

```bash
cat > /srv/wp/caddy/Caddyfile <<'CADDYEOF'
{
	auto_https off
}
import /etc/caddy/sites/*.caddy
CADDYEOF
```

Caddy compose file. The web root is shared read-only with the site containers, so Caddy serves static files and passes PHP to FPM:

```bash
cat > /srv/wp/caddy/compose.yml <<'YAMLEOF'
services:
  caddy:
    image: caddy:2
    container_name: wp-caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - ./sites:/etc/caddy/sites:ro
      - ./certs:/etc/caddy/certs:ro
      - /srv/wp/sites:/srv/wp/sites:ro
    networks: [wp-net]
networks:
  wp-net:
    external: true
YAMLEOF
```

```bash
docker compose -f /srv/wp/caddy/compose.yml up -d
```

Caddy's `auto_https off` means no outside check is needed. Port 80 must still redirect HTTP to HTTPS; add `http://<domain>` blocks (see the site route in step 21).

---

## 17. Site inventory file

Create the file once. Every site is one object. This is the input to the new-site steps below (N3). Schema:

```bash
echo '[]' > /srv/wp/sites.json
```

Object fields for each site: `domain`, `server`, `status` (`building`, `staging`, `live`, `moved`), `php`, `wordpress`, `theme_tag`, `blocks_tag`, `media` (`local` or `r2`), `db_name`, `db_user`, `backup_stored`, `created`.

---

## 18. Backups (nightly database and files, off the server)

Storage provider: **Marcos decides (open)**. The commands below write to `/srv/backups` on the server. The off-server copy step is **(to confirm)** once the provider is chosen.

Nightly dump for every site, at 03:15 server time (write the hour in the site's row in SITES.md):

```bash
sudo tee /usr/local/bin/wp-backup-all >/dev/null <<'BKEOF'
#!/bin/sh
set -eu
STAMP=$(date +%F)
for dir in /srv/wp/sites/*/; do
  domain=$(basename "$dir")
  slug=$(echo "$domain" | tr '.' '-')
  c="wp-site-$slug"
  docker ps --format '{{.Names}}' | grep -qx "$c" || continue
  docker exec "$c" wp db export "/tmp/$c-$STAMP.sql" --allow-root --add-drop-table
  docker cp "$c:/tmp/$c-$STAMP.sql" "/srv/backups/$c-$STAMP.sql"
  docker exec "$c" rm -f "/tmp/$c-$STAMP.sql"
  gzip -f "/srv/backups/$c-$STAMP.sql"
  tar -czf "/srv/backups/$c-uploads-$STAMP.tar.gz" -C /srv/wp/sites "$domain/html/wp-content/uploads"
done
find /srv/backups -type f -mtime +14 -delete
BKEOF
sudo chmod 755 /usr/local/bin/wp-backup-all
```

Schedule it (cron, as root):

```bash
echo '15 3 * * * root /usr/local/bin/wp-backup-all >> /var/log/wp-backup.log 2>&1' | sudo tee /etc/cron.d/wp-backup >/dev/null
```

**Check** after the first run (`sudo /usr/local/bin/wp-backup-all` by hand, then): the files exist and are not empty, and the archives test clean.

```bash
ls -lh /srv/backups/ && for f in /srv/backups/*.gz; do gzip -t "$f" && echo "OK $f"; done
```

Monthly restore test: devops.md section 7. Do not skip it.

---

## 19. Verification of the server baseline

Run every check. Write the output in the server's notes.

```bash
sudo ufw status verbose && sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication) ' && systemctl is-enabled fail2ban unattended-upgrades && docker ps --format '{{.Names}} {{.Status}}'
```

Expected: ports 22, 80, 443 only; `permitrootlogin no`; `passwordauthentication no`; both services `enabled`; `wp-mariadb` and `wp-caddy` up.

---

# Installing a new site (`site new <domain>`)

Until the `site new` script is built, run these steps by hand, in order. Its later build is to confirm (see hosting-and-site-move.md section 7 and 5).

Set variables for each site (one block):

```bash
export DOMAIN="<domain.tld>"
export SITE_SLUG="$(echo "$DOMAIN" | tr '.' '-')"
export DB_NAME="wp_${SITE_SLUG//-/_}"
export DB_USER="u_${SITE_SLUG//-/_}"
export TAG="<theme-release-tag, for example v1.0.0-rc.28>"
```

## Step N1. Registrar and DNS (Marcos or the client does this)

Before any change, record the current DNS records for the domain (devops.md section 3, step 1). Then, at the registrar, Marcos or the client adds the record. Lower the TTL to 300 seconds at least 24 hours earlier. MX records stay as they are (devops.md section 4).

**Check** (after the change; uses a public resolver):

```bash
dig @1.1.1.1 +short "$DOMAIN" A
```

It must return the Cloudflare proxy address, not the origin IP (orange cloud on).

## Step N2. Cloudflare

In the Cloudflare dashboard for the zone, Marcos does this: set the DNS record to Proxied, and SSL/TLS to **Full (strict)**. The Origin CA certificate (step 16) covers the domain.

## Step N3. Inventory row

Add the site as `building` in `/srv/wp/sites.json`:

```bash
jq --arg d "$DOMAIN" '. + [{domain:$d, server:"<server-name>", status:"building", php:"8.3", wordpress:"<version>", theme_tag:"'"$TAG"'", blocks_tag:"<tag>", media:"local", db_name:"'"$DB_NAME"'", db_user:"'"$DB_USER"'", backup_stored:false, created:"'"$(date +%F)"'"}]' /srv/wp/sites.json > /tmp/sites.json && mv /tmp/sites.json /srv/wp/sites.json
```

**Check:** `jq '.[] | select(.domain=="'"$DOMAIN"'")' /srv/wp/sites.json` prints the row.

## Step N4. Database and database user (the database password is generated and never printed)

Create a database and a user that can reach only that database:

```bash
export DB_PASS="$(openssl rand -base64 24 | tr -d '/+=')" && docker exec -i wp-mariadb sh -c 'mariadb -uroot -p"$MARIADB_ROOT_PASSWORD"' <<SQLEOF
CREATE DATABASE \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER '$DB_USER'@'%' IDENTIFIED BY '$DB_PASS';
GRANT ALL PRIVILEGES ON \`$DB_NAME\`.* TO '$DB_USER'@'%';
FLUSH PRIVILEGES;
SQLEOF
```

Save `DB_PASS` in the server's `.env` for this site only (step N5), not in a chat. **Check:** `docker exec wp-mariadb sh -c 'mariadb -uroot -p"$MARIADB_ROOT_PASSWORD" -e "SHOW DATABASES LIKE '"'"'$DB_NAME'"'"'"'` prints the database name.

## Step N5. Site folder and environment file

```bash
install -d -m 700 -o deploy -g deploy "/srv/wp/sites/$DOMAIN" && printf 'DB_NAME=%s\nDB_USER=%s\nDB_PASS=%s\n' "$DB_NAME" "$DB_USER" "$DB_PASS" > "/srv/wp/sites/$DOMAIN/.env" && chmod 600 "/srv/wp/sites/$DOMAIN/.env"
```

## Step N6. Site compose file (one PHP-FPM container per site, from the shared image)

```bash
cat > "/srv/wp/sites/$DOMAIN/compose.yml" <<YAMLEOF
services:
  php:
    image: marccent-wp:php8.3
    container_name: wp-site-$SITE_SLUG
    restart: unless-stopped
    env_file: .env
    environment:
      WORDPRESS_DB_HOST: wp-mariadb
      WORDPRESS_DB_NAME: \${DB_NAME}
      WORDPRESS_DB_USER: \${DB_USER}
      WORDPRESS_DB_PASSWORD: \${DB_PASS}
    volumes:
      - ./html:/var/www/html
    networks: [wp-net]
networks:
  wp-net:
    external: true
YAMLEOF
```

Note the escaped `\${...}` so the values are read from `.env` at start, not written into the file.

## Step N7. Start the site container

```bash
docker compose --project-directory "/srv/wp/sites/$DOMAIN" up -d
```

**Check:** the container is running and PHP-FPM listens (to confirm the FPM port on the image).

```bash
docker ps --filter "name=wp-site-$SITE_SLUG" --format '{{.Names}} {{.Status}}'
```

## Step N8. Caddy route (plain HTTP to HTTPS, then PHP)

Write the site's Caddy snippet (to confirm: the `php_fastcgi` target and the web root path inside the Caddy container; this is the design, not yet tested):

```bash
cat > "/srv/wp/caddy/sites/$SITE_SLUG.caddy" <<CADDYEOF
http://$DOMAIN, http://www.$DOMAIN {
	redir https://$DOMAIN{uri} permanent
}
$DOMAIN, www.$DOMAIN {
	tls /etc/caddy/certs/origin.pem /etc/caddy/certs/origin.key
	root * /srv/wp/sites/$DOMAIN/html
	encode zstd gzip
	php_fastcgi wp-site-$SITE_SLUG:9000
	file_server
}
CADDYEOF
```

The `www` redirect goes to the bare domain. Confirm which one the client uses (SEO role decides; to confirm).

Reload Caddy, then check the config:

```bash
docker exec wp-caddy caddy validate --config /etc/caddy/Caddyfile
```

```bash
docker exec wp-caddy caddy reload --config /etc/caddy/Caddyfile
```

## Step N9. Install WordPress (WP-CLI, as the web user)

Admin password is generated and never printed. Marcos stores it in the password manager.

```bash
export ADMIN_USER="<admin-login, not admin>" ADMIN_EMAIL="<admin-email>" SITE_TITLE="<site title>" ADMIN_PASS="$(openssl rand -base64 24 | tr -d '/+=')"
```

```bash
docker exec -u www-data wp-site-$SITE_SLUG wp core install --url="https://$DOMAIN" --title="$SITE_TITLE" --admin_user="$ADMIN_USER" --admin_password="$ADMIN_PASS" --admin_email="$ADMIN_EMAIL" --skip-email
```

**Check:** `docker exec -u www-data wp-site-$SITE_SLUG wp core version` prints the version, and no user is named `admin` (devops.md section 11):

```bash
docker exec -u www-data wp-site-$SITE_SLUG wp user list --role=administrator --fields=user_login
```

Write the admin password into Marcos's password manager now, then `unset ADMIN_PASS`.

## Step N10. Theme and Blocks at the pinned release tag (never a branch, never committed dist/)

The release asset route (task 031) is **not finished**. The asset name and download command are **(to confirm)**. The pattern below is the planned route:

```bash
curl -fsSL -o /tmp/marccent-theme.tar.gz "https://github.com/marcoscenteno89/marccent-theme/releases/download/$TAG/marccent-theme-$TAG.tar.gz"
```

Unpack into the site's themes folder (to confirm the folder name inside the archive):

```bash
tar -xzf /tmp/marccent-theme.tar.gz -C "/srv/wp/sites/$DOMAIN/html/wp-content/themes/"
```

Blocks follows the same pattern into `wp-content/plugins/` (to confirm the asset name and tag, `blocks_tag`).

Activate (to confirm the theme and plugin slugs):

```bash
docker exec -u www-data wp-site-$SITE_SLUG wp theme activate "<theme-slug>"
```

```bash
docker exec -u www-data wp-site-$SITE_SLUG wp plugin activate marccent-blocks
```

**Check:** the versions match the tag: `docker exec -u www-data wp-site-$SITE_SLUG wp plugin list --status=active --fields=name,version`.

## Step N11. Seed the content

Take the Developer's export (the package from the Developer role, devops.md section 3 "Before step 1"). The import method is **(to confirm)**. Use the database dump and the uploads folder from the export, and the same URL map.

```bash
docker exec -u www-data wp-site-$SITE_SLUG wp search-replace '<old-url>' "https://$DOMAIN" --all-tables --dry-run
```

Read the count, then run without `--dry-run`. Serialized data is handled by `search-replace`; do not edit a dump by hand.

## Step N12. TLS check

```bash
curl -sI "https://$DOMAIN/" | head -1
```

Expected: `HTTP/2 200`. Then the origin lock (step 11b) must still hold from outside Cloudflare.

## Step N13. Staging and launch checks

Staging is `noindex` until launch (devops.md section 1). Run devops.md section 14 steps 5 to 9 and the QA pre-launch checks (qa.md). Record each result in the site's row in SITES.md.

```bash
curl -s "https://$DOMAIN/" | grep -i noindex
```

Expected before launch: prints the noindex tag. Expected at launch: prints nothing (devops.md section 14, step 5).

## Step N14. Inventory and backup

Set the site's row to `live` only after step N13 passes and Marcos says yes, then include the site in `wp-backup-all` (section 18; the script includes every site whose container is running). Mark `backup_stored` once the off-server copy is confirmed.

---

## Open for Marcos (to settle, not decided here)

- VPS provider and region (none chosen).
- Off-server backup storage (none chosen).
- Origin CA (this doc) or Let's Encrypt DNS-01 (C4).
- Which PHP version (step 15): to confirm against the plugin headers.
- Whether `site new` is built as a script, and in which repo (hosting-and-site-move.md section 12).

## Not tested (to confirm on the first server)

Every command in this doc. Nothing here has been executed. Run the server setup once on a throwaway VPS before any client site goes on it.

