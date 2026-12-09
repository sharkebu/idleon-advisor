param([switch]$NoBrowser, [switch]$ServerOnly, [switch]$LaunchIdleon)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Port = 3100
$CdpPort = 32123

function Get-Json { param([string]$Uri) try { Invoke-RestMethod -Uri $Uri -TimeoutSec 2 -ErrorAction Stop } catch { $null } }

function Find-IdleonExecutable {
  $running = Get-CimInstance Win32_Process -Filter "Name='LegendsOfIdleon.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.ExecutablePath } |
    Select-Object -First 1 -ExpandProperty ExecutablePath
  if ($running -and (Test-Path -LiteralPath $running)) { return $running }

  $steamRoots = @(
    (Get-ItemProperty -LiteralPath 'HKCU:\Software\Valve\Steam' -ErrorAction SilentlyContinue).SteamPath
    (Get-ItemProperty -LiteralPath 'HKLM:\SOFTWARE\WOW6432Node\Valve\Steam' -ErrorAction SilentlyContinue).InstallPath
  ) | Where-Object { $_ } | Select-Object -Unique

  foreach ($steamRoot in $steamRoots) {
    $libraries = @($steamRoot)
    $libraryFile = [IO.Path]::Combine($steamRoot, 'steamapps\libraryfolders.vdf')
    if (Test-Path -LiteralPath $libraryFile) {
      $libraries += Select-String -LiteralPath $libraryFile -Pattern '"path"\s+"([^"]+)"' -AllMatches |
        ForEach-Object { $_.Matches } |
        ForEach-Object { $_.Groups[1].Value -replace '\\\\', '\' }
    }

    foreach ($library in ($libraries | Select-Object -Unique)) {
      $candidate = [IO.Path]::Combine($library, 'steamapps\common\Legends of Idleon\LegendsOfIdleon.exe')
      if ([IO.File]::Exists($candidate)) { return $candidate }
    }
  }

  throw 'LegendsOfIdleon.exe was not found in your Steam libraries.'
}

function Start-Server {
  $health = Get-Json "http://127.0.0.1:$Port/api/health"
  if ($health -and $health.app -eq 'ebu-idleon-tracker') {
    $want = (Get-Content -Raw -LiteralPath (Join-Path $Root 'package.json') | ConvertFrom-Json).version
    if ($health.version -eq $want) { return }
    # an older copy is still running: replace it
    try { Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:$Port/api/quit" -Headers @{ 'x-tracker' = '1' } -TimeoutSec 3 | Out-Null } catch { }
    Start-Sleep -Seconds 1
    $health = Get-Json "http://127.0.0.1:$Port/api/health"
    if ($health -and $health.app -eq 'ebu-idleon-tracker') {
      # version 1 had no quit: stop it only if it really is this tracker's node process
      Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object {
        $p = Get-CimInstance Win32_Process -Filter "ProcessId=$_"
        if ($p.Name -eq 'node.exe' -and $p.CommandLine -match 'server\.mjs') { Stop-Process -Id $_ -Force }
      }
      Start-Sleep -Seconds 1
      $health = Get-Json "http://127.0.0.1:$Port/api/health"
    }
  }
  if ($health) { throw "Port $Port is used by another program." }
  $node = (Get-Command node -ErrorAction Stop).Source
  Start-Process -FilePath $node -ArgumentList 'server.mjs' -WorkingDirectory $Root -WindowStyle Hidden
  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 250
    if (Get-Json "http://127.0.0.1:$Port/api/health") { return }
  }
  throw 'The tracker server did not start. Run "npm start" in this folder to see why.'
}

# Starts the game with a loopback-only debug port so the tracker can read the cloud save. Never closes a running game.
function Start-Idleon {
  if (Get-Json "http://127.0.0.1:$CdpPort/json/version") { return }
  if (Get-Process -Name 'LegendsOfIdleon' -ErrorAction SilentlyContinue) {
    Write-Warning 'IdleOn is already open without live sync. Close it yourself, then run this again. You can still paste a save.'
    return
  }
  $exe = Find-IdleonExecutable
  Start-Process -FilePath $exe -ArgumentList @("--remote-debugging-port=$CdpPort", '--remote-debugging-address=127.0.0.1') -WorkingDirectory (Split-Path -Parent $exe)
}

# Opens the tracker in its own window (Edge or Chrome app mode); falls back to the default browser.
function Open-App {
  $url = "http://127.0.0.1:$Port/"
  $roots = @(${env:ProgramFiles(x86)}, $env:ProgramFiles, $env:LOCALAPPDATA) | Where-Object { $_ }
  foreach ($sub in 'Microsoft\Edge\Application\msedge.exe', 'Google\Chrome\Application\chrome.exe') {
    foreach ($r in $roots) {
      $exe = Join-Path $r $sub
      if (Test-Path -LiteralPath $exe) { Start-Process -FilePath $exe -ArgumentList "--app=$url"; return }
    }
  }
  Start-Process $url
}

Start-Server
if ($ServerOnly) { return }
if ($LaunchIdleon) { Start-Idleon }
if (-not $NoBrowser) { Open-App }
