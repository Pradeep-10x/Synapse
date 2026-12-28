# Synapse backend deployment

GitHub Actions runs CI for PRs and pushes to main. The EC2 timer checks the
public CI workflow every two minutes. It deploys the current main commit only
after that push passes CI. Keep the repository public and the workflow at
`.github/workflows/ci.yml` for this anonymous GitHub API integration.

The server runs `/usr/local/bin/synapse-deploy` as `synapse-deploy`. Its sudo
rule permits only restarting `synapse.service`. The app runs as `synapse`
with settings from `/etc/synapse/backend.env`. Systemd uses
`/opt/synapse/cd/current` as its working directory. Each release packages
`backend/package.json`, `backend/package-lock.json` and `backend/src`.
A restart briefly disconnects sockets. If the new process fails its local
health check, the deployer restores the preceding release and records the
failed SHA to prevent a restart loop.

On EC2, check the active revision and latest deployment with:

```sh
readlink -f /opt/synapse/cd/current
systemctl status synapse-deploy.timer
sudo journalctl -u synapse-deploy -n 30 --no-pager
sudo journalctl -u synapse -n 30 --no-pager
```

To retry a rolled-back revision after fixing configuration, run:

```sh
sudo systemctl stop synapse-deploy.timer
while systemctl is-active --quiet synapse-deploy.service; do sleep 2; done
sudo -u synapse-deploy truncate -s 0 /opt/synapse/cd/checked
sudo systemctl start synapse-deploy.timer
sudo systemctl start synapse-deploy.service
```

Deployment scripts and units are installed separately by an administrator.
To update them from this directory on EC2:

```sh
sudo install -m 0755 deploy.sh /usr/local/bin/synapse-deploy
sudo install -m 0644 synapse-deploy.service synapse-deploy.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl restart synapse-deploy.timer
```
