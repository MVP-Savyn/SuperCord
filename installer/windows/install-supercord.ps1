<#
.SYNOPSIS
    SuperCord Non-Destructive Installer / Repair / Uninstaller for Windows (Vencord & Equicord)
    Inherits CinemaCord's zero-trace philosophy:
      - Zero Windows Apps & Features registry footprint
      - Always writes UTF-8 WITHOUT BOM so Electron/Vencord/Equicord JSON.parse() never breaks
      - Auto-detects Discord / DiscordPTB / DiscordCanary + Vencord / Equicord / DiscordP2P / CinemaCord
      - 4 modes: vencord | equicord | existing | -Uninstall (plus -RepairShims for app-* updates)
#>
param(
    [string]$SourceDir = "$env:LOCALAPPDATA\SuperCord",
    [ValidateSet("auto", "vencord", "equicord", "existing")]
    [string]$Mode = "auto",
    [switch]$SkipClientDownload,
    [switch]$RepairShims,
    [switch]$Uninstall,
    [switch]$RestartDiscord
)

$ErrorActionPreference = "Stop"
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false
$DataDir = Join-Path $env:LOCALAPPDATA "SuperCord"
$PluginsDir = Join-Path $DataDir "plugins"
$TargetJson = Join-Path $DataDir "target.json"
$StateJson = Join-Path $DataDir "state.json"
$LoaderPath = Join-Path $DataDir "supercord-loader.js"
$LegacyCinemaCordDir = Join-Path $env:LOCALAPPDATA "CinemaCord"
$LegacyCinemaCordDist = Join-Path $LegacyCinemaCordDir "addon-dist"
$DiscordFlavors = @("Discord", "DiscordPTB", "DiscordCanary")

function Write-Utf8NoBom([string]$Path, [string]$Text) {
    $dir = Split-Path -Parent $Path
    if ($dir -and -not (Test-Path $dir)) {
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
    }
    [System.IO.File]::WriteAllText($Path, $Text, $Utf8NoBom)
}

function Read-JsonSafe([string]$Path) {
    if (-not (Test-Path $Path)) { return $null }
    try {
        $raw = [System.IO.File]::ReadAllText($Path, $Utf8NoBom).TrimStart([char]0xFEFF)
        return ($raw | ConvertFrom-Json)
    } catch {
        return $null
    }
}

function Find-DiscordResources {
    $found = @()
    foreach ($variant in $DiscordFlavors) {
        $base = Join-Path $env:LOCALAPPDATA $variant
        if (-not (Test-Path $base)) { continue }
        $appDirs = Get-ChildItem -Path $base -Directory -Filter "app-*" -ErrorAction SilentlyContinue | Sort-Object Name -Descending
        foreach ($d in $appDirs) {
            $res = Join-Path $d.FullName "resources"
            if (Test-Path $res) {
                $found += [pscustomobject]@{
                    Flavor = $variant
                    RootDir = $base
                    ResourcesDir = $res
                    UpdateExe = (Join-Path $base "Update.exe")
                    ExeName = "$variant.exe"
                }
                break
            }
        }
    }
    return $found
}

function Extract-RequireFromFile([string]$Path) {
    if (-not (Test-Path $Path)) { return $null }
    try {
        $bytes = [System.IO.File]::ReadAllBytes($Path)
        if ($bytes.Length -gt 524288) { return $null }
        $text = [System.Text.Encoding]::UTF8.GetString($bytes)
        if ($text -match 'require\(\s*["'']([^"'']+)["'']\s*\)') {
            $p = $Matches[1] -replace '\\\\', '\'
            if ($p -and ($p -notmatch "SuperCord\\supercord-loader\.js") -and ($p -notmatch "CinemaCord\\addon-dist\\chain-loader\.js") -and (Test-Path $p)) {
                return $p
            }
        }
    } catch {}
    return $null
}

function Test-UsablePatcher([string]$Path) {
    if (-not $Path -or ($Path -match "SuperCord\\supercord-loader\.js") -or ($Path -match "CinemaCord\\addon-dist\\chain-loader\.js") -or -not (Test-Path $Path)) {
        return $false
    }
    if ($Path -like "*\Vencord\dist\patcher.js") {
        try {
            $raw = [System.IO.File]::ReadAllText($Path, $Utf8NoBom)
            if ($raw.Contains("migrateLegacyToAsar")) { return $false }
        } catch {}
    }
    return $true
}

function Detect-ExistingPatcher([object[]]$DiscordInstalls) {
    foreach ($inst in $DiscordInstalls) {
        $res = $inst.ResourcesDir
        foreach ($shim in @((Join-Path $res "app\index.js"), (Join-Path $res "app.asar"))) {
            $p = Extract-RequireFromFile $shim
            if (Test-UsablePatcher $p) { return $p }
        }
    }

    foreach ($cfgPath in @($TargetJson, (Join-Path $LegacyCinemaCordDir "addon-target.json"))) {
        $saved = Read-JsonSafe $cfgPath
        if ($saved -and $saved.targetPatcher) {
            $tp = [string]$saved.targetPatcher
            if (Test-UsablePatcher $tp) { return $tp }
        }
    }

    $candidates = @(
        (Join-Path $env:LOCALAPPDATA "DiscordP2P\bundles\addon-dist\chain-loader.js"),
        (Join-Path $env:APPDATA "Equicord\equicord.asar"),
        (Join-Path $env:APPDATA "Equicord\desktop.asar"),
        (Join-Path $env:APPDATA "Equicord\dist\desktop\patcher.js"),
        (Join-Path $env:APPDATA "Equicord\dist\patcher.js"),
        (Join-Path $env:APPDATA "Vencord\dist\patcher.js"),
        (Join-Path $env:APPDATA "Vencord\dist\desktop\patcher.js"),
        (Join-Path $env:APPDATA "Vencord\vencord.asar"),
        (Join-Path $env:APPDATA "Vencord\desktop.asar")
    )
    foreach ($c in $candidates) {
        if (Test-UsablePatcher $c) { return $c }
    }
    return $null
}

function Test-ValidAsarFile([string]$Path) {
    if (-not (Test-Path $Path)) { return $false }
    try {
        $info = Get-Item -Path $Path -ErrorAction Stop
        if ($info.Length -lt 65536) { return $false }
        $fs = [System.IO.File]::OpenRead($Path)
        try {
            $br = New-Object System.IO.BinaryReader($fs)
            $null = $br.ReadUInt32()
            $null = $br.ReadUInt32()
            $null = $br.ReadUInt32()
            $jsonSize = $br.ReadUInt32()
            if ($jsonSize -lt 16 -or $jsonSize -gt 10485760) { return $false }
            $hdrText = [System.Text.Encoding]::UTF8.GetString($br.ReadBytes([int]$jsonSize))
            return ($hdrText.Contains('"patcher.js"') -and $hdrText.Contains('"preload.js"') -and $hdrText.Contains('"renderer.js"'))
        } finally {
            $fs.Dispose()
        }
    } catch {
        return $false
    }
}

function Get-VencordInstallSnapshot([object[]]$DiscordInstalls) {
    $vencordRoot = Join-Path $env:APPDATA "Vencord"
    $candidates = @(
        (Join-Path $vencordRoot "dist\patcher.js"),
        (Join-Path $vencordRoot "dist\desktop\patcher.js"),
        (Join-Path $vencordRoot "vencord.asar"),
        (Join-Path $vencordRoot "desktop.asar")
    )
    $latestPatcherTick = [int64]0
    $patcherPath = $null
    foreach ($p in $candidates) {
        if (Test-UsablePatcher $p) {
            $tick = (Get-Item $p -ErrorAction SilentlyContinue).LastWriteTimeUtc.Ticks
            if ($tick -gt $latestPatcherTick) {
                $latestPatcherTick = $tick
                $patcherPath = $p
            }
        }
    }

    $patchedCount = 0
    $latestDiscordTick = [int64]0
    foreach ($inst in $DiscordInstalls) {
        $res = $inst.ResourcesDir
        $appAsar = Join-Path $res "app.asar"
        $origAsar = Join-Path $res "_app.asar"
        $appIdx = Join-Path $res "app\index.js"
        $shimTarget = $null
        $shimTick = [int64]0
        if (Test-Path $appIdx) {
            $t = Extract-RequireFromFile $appIdx
            if ($t -and ($t -match "Vencord")) {
                $shimTarget = $t
                $shimTick = (Get-Item $appIdx -ErrorAction SilentlyContinue).LastWriteTimeUtc.Ticks
            }
        }
        if (-not $shimTarget -and (Test-Path $origAsar) -and (Test-Path $appAsar)) {
            $t = Extract-RequireFromFile $appAsar
            if ($t -and ($t -match "Vencord")) {
                $shimTarget = $t
                $shimTick = (Get-Item $appAsar -ErrorAction SilentlyContinue).LastWriteTimeUtc.Ticks
            }
        }
        if ($shimTarget) {
            $patchedCount++
            if ($shimTick -gt $latestDiscordTick) { $latestDiscordTick = $shimTick }
        }
    }

    return [pscustomobject]@{
        PatcherPath = $patcherPath
        LatestPatcherTick = $latestPatcherTick
        PatchedCount = $patchedCount
        LatestDiscordTick = $latestDiscordTick
    }
}

function Stop-DiscordProcesses {
    $stopped = @()
    foreach ($flavor in $DiscordFlavors) {
        $procs = Get-Process -Name $flavor -ErrorAction SilentlyContinue
        if ($procs) {
            $stopped += $flavor
            $procs | Stop-Process -Force -ErrorAction SilentlyContinue
        }
    }
    if ($stopped.Count -gt 0) { Start-Sleep -Milliseconds 1200 }
    return $stopped
}

function Show-GraphicalError([string]$Message, [string]$Title = "SuperCord") {
    try {
        Add-Type -AssemblyName System.Windows.Forms -ErrorAction SilentlyContinue
        [System.Windows.Forms.MessageBox]::Show(
            $Message,
            $Title,
            [System.Windows.Forms.MessageBoxButtons]::OK,
            [System.Windows.Forms.MessageBoxIcon]::Error
        ) | Out-Null
    } catch {}
}

function Resolve-DiscordP2PChain([string]$BasePatcher) {
    $p2pDir = Join-Path $env:LOCALAPPDATA "DiscordP2P"
    $p2pChain = Join-Path $p2pDir "bundles\addon-dist\chain-loader.js"
    if (-not (Test-Path $p2pChain)) { return $BasePatcher }

    $p2pTargetJson = Join-Path $p2pDir "addon-target.json"
    $p2pTarget = $null
    $obj = Read-JsonSafe $p2pTargetJson
    if ($obj -and $obj.targetPatcher) { $p2pTarget = [string]$obj.targetPatcher }

    $safeBase = if ($BasePatcher -and ($BasePatcher -notmatch "SuperCord") -and ($BasePatcher -notmatch "DiscordP2P") -and (Test-Path $BasePatcher)) {
        $BasePatcher
    } else {
        $null
    }

    if ($safeBase -and ((-not $p2pTarget) -or ($p2pTarget -match "SuperCord") -or -not (Test-Path $p2pTarget))) {
        $p2pObj = if ($obj) { $obj } else { [pscustomobject]@{} }
        $p2pObj | Add-Member -NotePropertyName targetPatcher -NotePropertyValue $safeBase -Force
        Write-Utf8NoBom $p2pTargetJson ($p2pObj | ConvertTo-Json -Depth 10)
    }

    return $p2pChain
}

function Invoke-OfficialVencordInstaller([object[]]$DiscordInstalls) {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $tmpExe = Join-Path ([System.IO.Path]::GetTempPath()) ("VencordInstaller-" + [Guid]::NewGuid().ToString("N") + ".exe")
    $url = "https://github.com/Vencord/Installer/releases/latest/download/VencordInstaller.exe"

    Write-Host "[SuperCord] Descargando VencordInstaller oficial temporal..."
    $wc = New-Object System.Net.WebClient
    $wc.Headers.Add("User-Agent", "SuperCord-Installer/0.1")
    $wc.DownloadFile($url, $tmpExe)
    if (-not (Test-Path $tmpExe) -or (Get-Item $tmpExe).Length -lt 100000) {
        Remove-Item -Force $tmpExe -ErrorAction SilentlyContinue
        Show-GraphicalError "No se pudo descargar VencordInstaller.exe oficial desde GitHub." "SuperCord - Error"
        throw "No se pudo descargar VencordInstaller.exe oficial."
    }

    $null = Stop-DiscordProcesses

    # Restore vanilla app.asar so VencordInstaller doesn't fail on an already-patched install
    foreach ($inst in $DiscordInstalls) {
        $res = $inst.ResourcesDir
        $appAsar = Join-Path $res "app.asar"
        $origAsar = Join-Path $res "_app.asar"
        $appDir = Join-Path $res "app"
        if (Test-Path $origAsar) {
            Remove-Item -Force $appAsar -ErrorAction SilentlyContinue
            Move-Item -Force $origAsar $appAsar
        }
        if (Test-Path $appDir) {
            $appIdx = Join-Path $appDir "index.js"
            $req = Extract-RequireFromFile $appIdx
            if ($req -or -not (Test-Path $appIdx)) {
                Remove-Item -Recurse -Force $appDir -ErrorAction SilentlyContinue
            }
        }
    }

    $baseline = Get-VencordInstallSnapshot $DiscordInstalls
    $proc = $null
    $detectedInstallOrRepair = $false
    $finalPatcher = $null

    try {
        Write-Host "[SuperCord] Abriendo VencordInstaller oficial. Pulsa 'Install' o 'Reinstall/Repair'..."
        $proc = Start-Process -FilePath $tmpExe -PassThru
        while (-not $proc.HasExited) {
            Start-Sleep -Milliseconds 400
            $now = Get-VencordInstallSnapshot $DiscordInstalls
            $isFresh = ($baseline.PatchedCount -eq 0) -and ($now.PatchedCount -gt 0) -and ($null -ne $now.PatcherPath)
            $isRepair = ($now.PatchedCount -gt 0) -and ($null -ne $now.PatcherPath) -and (
                ($now.LatestDiscordTick -gt $baseline.LatestDiscordTick) -or
                ($now.LatestPatcherTick -gt $baseline.LatestPatcherTick)
            )
            if ($isFresh -or $isRepair) {
                Start-Sleep -Milliseconds 2000
                $confirm = Get-VencordInstallSnapshot $DiscordInstalls
                if ($confirm.PatchedCount -gt 0 -and $confirm.PatcherPath) {
                    $detectedInstallOrRepair = $true
                    $finalPatcher = $confirm.PatcherPath
                    break
                }
            }
        }
        if (-not $detectedInstallOrRepair) {
            $after = Get-VencordInstallSnapshot $DiscordInstalls
            if ($after.PatchedCount -gt 0 -and $null -ne $after.PatcherPath) {
                $detectedInstallOrRepair = $true
                $finalPatcher = $after.PatcherPath
            }
        }
    } finally {
        if ($proc -and -not $proc.HasExited) {
            try { $null = $proc.CloseMainWindow() } catch {}
            Start-Sleep -Milliseconds 500
            if (-not $proc.HasExited) {
                try { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue } catch {}
            }
        }
        Start-Sleep -Milliseconds 300
        # Always delete the temporary VencordInstaller executable
        Remove-Item -Force $tmpExe -ErrorAction SilentlyContinue
    }

    if (-not $detectedInstallOrRepair -or -not $finalPatcher) {
        $errMsg = "No se completó 'Install' ni 'Reinstall/Repair' en VencordInstaller. SuperCord no modificará Discord."
        Show-GraphicalError $errMsg "SuperCord - Instalación cancelada"
        throw $errMsg
    }

    Write-Host "[SuperCord] Vencord instalado/reparado -> $finalPatcher (instalador temporal eliminado)"
    return $finalPatcher
}

function Download-LatestEquicord([string]$DestAsar) {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $tmpFile = Join-Path ([System.IO.Path]::GetTempPath()) ("supercord-equicord-" + [Guid]::NewGuid().ToString("N") + ".asar")
    try {
        $wc = New-Object System.Net.WebClient
        $wc.Headers.Add("User-Agent", "SuperCord-Installer/0.1")
        $wc.DownloadFile("https://github.com/Equicord/Equicord/releases/latest/download/desktop.asar", $tmpFile)
        if (-not (Test-ValidAsarFile $tmpFile)) {
            throw "desktop.asar descargado de Equicord no es válido."
        }
        $parent = Split-Path -Parent $DestAsar
        if ($parent -and -not (Test-Path $parent)) {
            New-Item -ItemType Directory -Force -Path $parent | Out-Null
        }
        Move-Item -Path $tmpFile -Destination $DestAsar -Force
        return $true
    } finally {
        Remove-Item -Force $tmpFile -ErrorAction SilentlyContinue
    }
}

function Migrate-LegacyCinemaCord {
    if (-not (Test-Path $LegacyCinemaCordDist)) { return }
    $hasNative = Test-Path (Join-Path $LegacyCinemaCordDist "addon-native.cjs")
    $hasRenderer = Test-Path (Join-Path $LegacyCinemaCordDist "addon-renderer.js")
    if (-not ($hasNative -and $hasRenderer)) { return }

    $existingManifest = Read-JsonSafe (Join-Path $LegacyCinemaCordDist "manifest.json")
    $version = if ($existingManifest -and $existingManifest.version) { ([string]$existingManifest.version).TrimStart("v", "V") } else { "0.4.0" }
    $dstDir = Join-Path $PluginsDir "CinemaCord\$version"

    if (-not (Test-Path (Join-Path $dstDir "addon-renderer.js"))) {
        New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
        Get-ChildItem -Path $LegacyCinemaCordDist -Force | Where-Object {
            $_.Name -ne "chain-loader.js" -and $_.Name -notmatch "\.(bak|old|tmp)$"
        } | ForEach-Object {
            Copy-Item -Path $_.FullName -Destination (Join-Path $dstDir $_.Name) -Recurse -Force
        }
    }

    $manifestPath = Join-Path $dstDir "manifest.json"
    if (-not (Test-Path $manifestPath)) {
        $manifest = @{
            id = "CinemaCord"
            name = "CinemaCord"
            description = "Watch together inside Discord: Stremio, YouTube & local media."
            repo = "MVP-Savyn/CinemaCord"
            version = $version
            ipcPrefix = "CinemaCord"
            folderName = "src/userplugins/cinemaCord"
            entrypoints = @{
                native = "addon-native.cjs"
                renderer = "addon-renderer.js"
                css = if (Test-Path (Join-Path $dstDir "addon-renderer.css")) { "addon-renderer.css" } else { $null }
                preload = if (Test-Path (Join-Path $dstDir "addon-preload.js")) { "addon-preload.js" } else { $null }
            }
            csp = @{}
            allowFrameEmbedding = @("web.stremio.com", "app.strem.io")
            bin = if (Test-Path (Join-Path $dstDir "bin")) { "bin" } else { $null }
            migratedFrom = $LegacyCinemaCordDist
        }
        Write-Utf8NoBom $manifestPath ($manifest | ConvertTo-Json -Depth 10)
    }

    $state = Read-JsonSafe $StateJson
    if (-not $state) {
        $state = [pscustomobject]@{
            version = "0.1.0"
            safeModeCount = 0
            lastBootTs = 0
            lastCleanBootTs = 0
            plugins = [pscustomobject]@{}
        }
    }
    if (-not $state.plugins) {
        $state | Add-Member -NotePropertyName plugins -NotePropertyValue ([pscustomobject]@{}) -Force
    }
    $ccEntry = [pscustomobject]@{
        id = "CinemaCord"
        repo = "MVP-Savyn/CinemaCord"
        activeVersion = $version
        previousVersion = $null
        enabled = $true
        installedAt = (Get-Date).ToUniversalTime().ToString("o")
        lastError = $null
    }
    $state.plugins | Add-Member -NotePropertyName CinemaCord -NotePropertyValue $ccEntry -Force
    Write-Utf8NoBom $StateJson ($state | ConvertTo-Json -Depth 10)
    Write-Host "[SuperCord] CinemaCord v$version migrado automáticamente sin tocar tu instalación original."
}

function Write-InjectorAsar([string]$AsarPath, [string]$TargetJsPath) {
    $pkgBytes = $Utf8NoBom.GetBytes('{"name":"discord","main":"index.js"}')
    $escaped = $TargetJsPath.Replace("\", "\\")
    $idxBytes = $Utf8NoBom.GetBytes("require(`"$escaped`");`n")

    $headerJson = "{`"files`":{`"package.json`":{`"size`":$($pkgBytes.Length),`"offset`":`"0`"},`"index.js`":{`"size`":$($idxBytes.Length),`"offset`":`"$($pkgBytes.Length)`"}}}"
    $jsonBytes = $Utf8NoBom.GetBytes($headerJson)
    $pad = (4 - ($jsonBytes.Length % 4)) % 4
    $headerDataSize = $jsonBytes.Length + $pad
    $headerObjSize = $headerDataSize + 4
    $headerTotalSize = $headerObjSize + 4

    $ms = New-Object System.IO.MemoryStream
    $bw = New-Object System.IO.BinaryWriter($ms)
    $bw.Write([uint32]4)
    $bw.Write([uint32]$headerTotalSize)
    $bw.Write([uint32]$headerObjSize)
    $bw.Write([uint32]$jsonBytes.Length)
    $bw.Write($jsonBytes)
    for ($i = 0; $i -lt $pad; $i++) { $bw.Write([byte]0) }
    $bw.Write($pkgBytes)
    $bw.Write($idxBytes)
    $bw.Flush()
    [System.IO.File]::WriteAllBytes($AsarPath, $ms.ToArray())
    $bw.Dispose()
    $ms.Dispose()
}

function Chain-DiscordInstalls([object[]]$DiscordInstalls) {
    foreach ($inst in $DiscordInstalls) {
        $res = $inst.ResourcesDir
        $appAsar = Join-Path $res "app.asar"
        $origAsar = Join-Path $res "_app.asar"
        $appDir = Join-Path $res "app"
        if ((Test-Path $appAsar) -and -not (Test-Path $origAsar)) {
            Move-Item -Force $appAsar $origAsar
        }
        if (Test-Path $appDir) {
            Remove-Item -Recurse -Force $appDir -ErrorAction SilentlyContinue
        }
        Write-InjectorAsar $appAsar $LoaderPath
        Write-Host "[SuperCord] Encadenado vía app.asar en $res"
    }
}

$discordInstalls = Find-DiscordResources

if ($Uninstall) {
    # Stop any sidecars inside SuperCord plugins/*/bin/
    if (Test-Path $PluginsDir) {
        Get-ChildItem -Path $PluginsDir -Recurse -Filter "*.exe" -ErrorAction SilentlyContinue | ForEach-Object {
            $procName = [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
            Get-Process -Name $procName -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
        }
    }
    Start-Sleep -Milliseconds 500

    $savedCfg = Read-JsonSafe $TargetJson
    $origPatcher = if ($savedCfg -and $savedCfg.targetPatcher) { [string]$savedCfg.targetPatcher } else { $null }
    foreach ($inst in $discordInstalls) {
        $res = $inst.ResourcesDir
        $appAsar = Join-Path $res "app.asar"
        $origAsar = Join-Path $res "_app.asar"
        if (Test-Path $origAsar) {
            if ($origPatcher -and ($origPatcher -notmatch "SuperCord") -and (Test-Path $origPatcher)) {
                Write-InjectorAsar $appAsar $origPatcher
            } else {
                Remove-Item -Force $appAsar -ErrorAction SilentlyContinue
                Move-Item -Force $origAsar $appAsar
            }
        }
    }

    Remove-Item -Recurse -Force $DataDir -ErrorAction SilentlyContinue
    try {
        Get-ChildItem "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall" -ErrorAction SilentlyContinue | ForEach-Object {
            $props = Get-ItemProperty $_.PSPath -ErrorAction SilentlyContinue
            if ($props -and $props.DisplayName -like "*SuperCord*") {
                Remove-Item -Recurse -Force $_.PSPath -ErrorAction SilentlyContinue
            }
        }
    } catch {}
    Write-Host "[SuperCord] Desinstalado por completo sin dejar rastro."
    exit 0
}

if ($RepairShims) {
    if (-not (Test-Path $LoaderPath)) {
        throw "SuperCord no está instalado en $LoaderPath"
    }
    Chain-DiscordInstalls $discordInstalls
    exit 0
}

$srcLoader = Join-Path $SourceDir "supercord-loader.js"
if (-not (Test-Path $srcLoader)) {
    throw "No se encontró supercord-loader.js en $SourceDir"
}

New-Item -ItemType Directory -Force -Path $DataDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $DataDir "manager") | Out-Null

if ((Resolve-Path $SourceDir).Path.TrimEnd("\") -ne (Resolve-Path $DataDir).Path.TrimEnd("\")) {
    Copy-Item -Path (Join-Path $SourceDir "supercord-loader.js") -Destination $LoaderPath -Force
    if (Test-Path (Join-Path $SourceDir "package.json")) {
        Copy-Item -Path (Join-Path $SourceDir "package.json") -Destination (Join-Path $DataDir "package.json") -Force
    }
    if (Test-Path (Join-Path $SourceDir "manager")) {
        Copy-Item -Path (Join-Path $SourceDir "manager\*") -Destination (Join-Path $DataDir "manager") -Recurse -Force
    }
}

$resolvedMode = $Mode
if ($resolvedMode -eq "auto") {
    $savedCfg = Read-JsonSafe $TargetJson
    if ($savedCfg -and $savedCfg.mode -and @("vencord", "equicord", "existing") -contains $savedCfg.mode) {
        $resolvedMode = [string]$savedCfg.mode
    } elseif (Detect-ExistingPatcher $discordInstalls) {
        $resolvedMode = "existing"
    } else {
        $resolvedMode = "vencord"
    }
}

$patcher = $null
switch ($resolvedMode) {
    "vencord" {
        if ($SkipClientDownload) {
            $patcher = Detect-ExistingPatcher $discordInstalls
        } else {
            $patcher = Invoke-OfficialVencordInstaller $discordInstalls
        }
    }
    "equicord" {
        $destAsar = Join-Path $env:APPDATA "Equicord\equicord.asar"
        if (-not $SkipClientDownload -or -not (Test-ValidAsarFile $destAsar)) {
            Write-Host "[SuperCord] Descargando la última versión oficial de Equicord..."
            $null = Download-LatestEquicord $destAsar
        }
        $patcher = $destAsar
    }
    "existing" {
        $patcher = Detect-ExistingPatcher $discordInstalls
        if (-not $patcher) {
            throw "No se detectó Vencord, Equicord ni DiscordP2P instalado. Elige el modo Vencord o Equicord."
        }
    }
}

if ($patcher) {
    $patcher = Resolve-DiscordP2PChain $patcher
    $targetObj = @{
        targetPatcher = $patcher
        mode = $resolvedMode
    } | ConvertTo-Json
    Write-Utf8NoBom $TargetJson $targetObj
    Write-Host "[SuperCord] Modo '$resolvedMode' activo -> base: $patcher"
}

Migrate-LegacyCinemaCord
Chain-DiscordInstalls $discordInstalls

if ($RestartDiscord) {
    $runningFlavors = Stop-DiscordProcesses
    $launched = $false
    foreach ($inst in $discordInstalls) {
        if (($runningFlavors.Count -eq 0 -and $inst.Flavor -eq "Discord") -or ($runningFlavors -contains $inst.Flavor)) {
            if (Test-Path $inst.UpdateExe) {
                Start-Process -FilePath $inst.UpdateExe -ArgumentList "--processStart", $inst.ExeName
                $launched = $true
            }
        }
    }
    if (-not $launched -and $discordInstalls.Count -gt 0) {
        $first = $discordInstalls[0]
        if (Test-Path $first.UpdateExe) {
            Start-Process -FilePath $first.UpdateExe -ArgumentList "--processStart", $first.ExeName
        }
    }
}

Write-Host "[SuperCord] Instalación ($resolvedMode) completada sin BOM ni rastro en Windows."
