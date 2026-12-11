# Prints the raw marketplace.json of every marketplace you have added, and installed_plugins.json, for the
# "you may not know this" skill suggestions. Parsing happens in hooks/lib.js (PowerShell's ConvertFrom-Json
# chokes on the official catalog's keys that differ only in case).
# Output: lines "@@marketplace <name>", "@@installed" or "@@directory", each followed by that file's JSON on one line.
# The directory (plugin-directory-cache-v2.json) lists far more plugins than the marketplaces; those can only be linked to.
$ErrorActionPreference = 'SilentlyContinue'
$root = Join-Path $env:USERPROFILE '.claude\plugins'
# A file as one line (the big directory file is ten times faster through .NET than Get-Content -Raw plus -replace)
function OneLine($path) { [IO.File]::ReadAllText($path).Replace("`r", ' ').Replace("`n", ' ') }
'@@installed'
(OneLine (Join-Path $root 'installed_plugins.json'))
$known = Get-Content (Join-Path $root 'known_marketplaces.json') -Raw | ConvertFrom-Json
foreach ($mk in $known.PSObject.Properties) {
  $file = Join-Path $mk.Value.installLocation '.claude-plugin\marketplace.json'
  if (-not (Test-Path $file)) { continue }
  '@@marketplace ' + $mk.Name
  (OneLine $file)
}
# Last, so a plugin that is in a marketplace you added is listed there (installable) and not again from the directory
$dir = Join-Path $root 'plugin-directory-cache-v2.json'
if (Test-Path $dir) {
  '@@directory'
  (OneLine $dir)
}
