# Prints the raw marketplace.json of every marketplace you have added, and installed_plugins.json, for the
# "you may not know this" skill suggestions. Parsing happens in hooks/lib.js (PowerShell's ConvertFrom-Json
# chokes on the official catalog's keys that differ only in case).
# Output: lines "@@marketplace <name>" or "@@installed", each followed by that file's JSON on one line.
$ErrorActionPreference = 'SilentlyContinue'
$root = Join-Path $env:USERPROFILE '.claude\plugins'
'@@installed'
(Get-Content (Join-Path $root 'installed_plugins.json') -Raw) -replace '\s*[\r\n]+\s*', ' '
$known = Get-Content (Join-Path $root 'known_marketplaces.json') -Raw | ConvertFrom-Json
foreach ($mk in $known.PSObject.Properties) {
  $file = Join-Path $mk.Value.installLocation '.claude-plugin\marketplace.json'
  if (-not (Test-Path $file)) { continue }
  '@@marketplace ' + $mk.Name
  (Get-Content $file -Raw) -replace '\s*[\r\n]+\s*', ' '
}
