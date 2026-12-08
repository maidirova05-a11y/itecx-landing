# Деплой itecx.kz на свой сервер (Docker) и автодеплой

Как устроено сейчас:

```
интернет → nginx (443, itecx.kz) → 127.0.0.1:3103 → контейнер itecx-app-1
                                                  └→ контейнер itecx-db-1 (том db-data)
код: /opt/apps/itecx (git, ветка main), запуск: docker compose (compose.yaml)
```

## Ручной деплой

```bash
cd /opt/apps/itecx
git pull --ff-only origin main
docker compose up -d --build app
```

Пересобирается только `app`; база и заявки (том `db-data`) не затрагиваются.

## Автодеплой из GitHub

После каждого пуша в `main`, когда CI зелёный, `.github/workflows/deploy.yml`
заходит на сервер по SSH и запускает `/usr/local/bin/itecx-deploy`.
Ключ для этого умеет только запускать этот скрипт — ни shell, ни других
команд через него получить нельзя.

### 1. Скрипт деплоя на сервере (один раз)

```bash
cat > /usr/local/bin/itecx-deploy <<'EOF'
#!/bin/sh
set -eu
exec 9>/tmp/itecx-deploy.lock; flock -n 9 || { echo "деплой уже идёт"; exit 1; }
cd /opt/apps/itecx
git pull --ff-only origin main
docker compose up -d --build app
docker image prune -f >/dev/null
echo "OK: $(git log -1 --format='%h %s')"
EOF
chmod 755 /usr/local/bin/itecx-deploy
```

Проверка: `/usr/local/bin/itecx-deploy` → в конце `OK: <коммит>`.

### 2. Ключ только для деплоя (один раз)

```bash
ssh-keygen -t ed25519 -N "" -C "github-deploy-itecx" -f /root/itecx-deploy-key
echo "command=\"/usr/local/bin/itecx-deploy\",no-port-forwarding,no-agent-forwarding,no-X11-forwarding,no-pty $(cat /root/itecx-deploy-key.pub)" >> /root/.ssh/authorized_keys
```

### 3. Секреты в GitHub

Репозиторий → **Settings → Environments → New environment** `production`
(там же можно включить ручное подтверждение деплоя), затем в нём
**Add environment secret**:

| Секрет | Значение |
|---|---|
| `DEPLOY_HOST` | IP сервера |
| `DEPLOY_KEY` | весь вывод `cat /root/itecx-deploy-key` (приватный ключ, с строками BEGIN/END) |
| `DEPLOY_KNOWN_HOSTS` | вывод `ssh-keyscan -t ed25519 localhost 2>/dev/null \| sed "s/^localhost/IP_СЕРВЕРА/"` |

После этого удалите приватный ключ с сервера: `rm /root/itecx-deploy-key`
(публичная часть уже в `authorized_keys`).

### 4. Проверка

**Actions → Deploy → Run workflow**. Шаг «Проверка сайта» должен показать
`/ → 200`, `/polozhenie → 200`, `/guide → 200`.

### Отключить автодеплой

Удалите строку с `github-deploy-itecx` из `/root/.ssh/authorized_keys`
или секрет `DEPLOY_HOST`.
