#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
env_file="$script_dir/.env"
image_name="turbo-tech-web:latest"
back_url=""
robo_url=""
back_url_seen=false
robo_url_seen=false

if [[ ! -f "$env_file" ]]; then
  echo "Missing .env file in $script_dir." >&2
  exit 1
fi

trim() {
  local value="$1"
  value="${value#"${value%%[![:space:]]*}"}"
  value="${value%"${value##*[![:space:]]}"}"
  printf '%s' "$value"
}

while IFS= read -r line || [[ -n "$line" ]]; do
  line="$(trim "$line")"
  [[ -z "$line" || "$line" == \#* ]] && continue
  [[ "$line" == *=* ]] || {
    echo "Invalid .env entry; expected KEY=VALUE." >&2
    exit 1
  }

  key="$(trim "${line%%=*}")"
  value="$(trim "${line#*=}")"

  if [[ ${#value} -ge 2 ]]; then
    first="${value:0:1}"
    last="${value: -1}"
    if [[ "$first" == "\"" && "$last" == "\"" ]] || [[ "$first" == "'" && "$last" == "'" ]]; then
      value="${value:1:${#value}-2}"
    fi
  fi

  case "$key" in
    VITE_BACK_URL)
      [[ "$back_url_seen" == false ]] || {
        echo "Duplicate VITE_BACK_URL in .env." >&2
        exit 1
      }
      back_url="$value"
      back_url_seen=true
      ;;
    VITE_ROBO_URL)
      [[ "$robo_url_seen" == false ]] || {
        echo "Duplicate VITE_ROBO_URL in .env." >&2
        exit 1
      }
      robo_url="$value"
      robo_url_seen=true
      ;;
  esac
done < "$env_file"

if [[ -z "$back_url" || -z "$robo_url" ]]; then
  echo ".env must define non-empty VITE_BACK_URL and VITE_ROBO_URL values." >&2
  exit 1
fi

for url in "$back_url" "$robo_url"; do
  case "$url" in
    http://?*|https://?*) ;;
    *)
      echo "VITE_BACK_URL and VITE_ROBO_URL must start with http:// or https://." >&2
      exit 1
      ;;
  esac
done

docker build \
  --tag "$image_name" \
  --build-arg "VITE_BACK_URL=$back_url" \
  --build-arg "VITE_ROBO_URL=$robo_url" \
  "$script_dir"
