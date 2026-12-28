#!/bin/bash
set -euo pipefail

cd /opt/synapse/cd
export PATH=/opt/node22/bin:/usr/bin:/bin
repo=Pradeep-10x/Synapse
runs="https://api.github.com/repos/$repo/actions/workflows/ci.yml/runs?branch=main&event=push&per_page=1"

# Check the newest push, even when an older run was successful.
sha=$(curl -fsS --max-time 20 "$runs" | python3 -c '
import json, re, sys
runs = json.load(sys.stdin)["workflow_runs"]
if runs and runs[0]["conclusion"] == "success":
    sha = runs[0]["head_sha"]
    if re.fullmatch("[0-9a-f]{40}", sha):
        print(sha)
')
if [[ -z "$sha" || "$sha" == "$(cat checked 2>/dev/null || true)" ]]; then
    exit 0
fi

previous=$(readlink -e current)
release=$PWD/releases/$sha
if [[ "$previous" == "$release" ]]; then
    echo "$sha" > checked
    exit 0
fi

stage=$(mktemp -d "$PWD/releases/build.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
git clone --quiet --depth 1 --branch main "https://github.com/$repo.git" "$stage/repo"
cd "$stage/repo"
[[ "$(git rev-parse HEAD)" == "$sha" ]] || exit 0
git archive HEAD:backend package.json package-lock.json src > "$stage/backend.tar"
cd /opt/synapse/cd
mkdir -m 755 "$stage/backend"
tar -xf "$stage/backend.tar" -C "$stage/backend"
mkdir -p "$stage/backend/src/public/temp"

# Ignore frontend-only and documentation changes.
if diff -qr --exclude=node_modules --exclude=temp "$previous" "$stage/backend" >/dev/null; then
    echo "$sha" > checked
    exit 0
fi

echo "Preparing $sha"
(cd "$stage/backend" && npm ci --omit=dev --no-audit --no-fund)
chgrp synapse "$stage/backend/src/public/temp"
chmod 770 "$stage/backend/src/public/temp"
[[ "$(git ls-remote "https://github.com/$repo.git" refs/heads/main | cut -f1)" == "$sha" ]] || exit 0

activate() {
    ln -sfn "$1" "$stage/next"
    mv -Tf "$stage/next" current
    sudo -n /usr/bin/systemctl restart synapse.service || return 1
    for _ in {1..30}; do
        if curl --max-time 2 -fs http://127.0.0.1:5000/health >/dev/null; then
            return 0
        fi
        sleep 2
    done
    return 1
}

# A manual retry can encounter a directory left by a failed deployment.
if [[ -d "$release" ]]; then
    mv "$release" "$stage/old"
fi
mv "$stage/backend" "$release"
if ! activate "$release"; then
    echo "Health check failed for $sha, restoring $previous" >&2
    activate "$previous"
    echo "$sha" > checked
    exit 1
fi
echo "$sha" > checked
echo "Deployed $sha"
for dir in "$PWD"/releases/*; do
    if [[ "$dir" != "$previous" && "$dir" != "$release" && "${dir##*/}" =~ ^[0-9a-f]{40}$ ]]; then
        rm -rf -- "$dir"
    fi
done
