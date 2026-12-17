[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter()]
    [string]$ZipPath = (Join-Path $HOME 'Downloads\haven-artwork-collection.zip')
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
if (-not (Test-Path -LiteralPath (Join-Path $root 'src/components/haven/HavenShell.jsx') -PathType Leaf)) {
    throw 'Run the installer from the HAVEN repository scripts folder.'
}
if (-not (Test-Path -LiteralPath $ZipPath -PathType Leaf)) {
    throw "Artwork ZIP not found: $ZipPath. Pass -ZipPath with the full downloaded file path."
}

Add-Type -AssemblyName System.IO.Compression.FileSystem
$names = @('everyday-reverie', 'untamed-sovereignty', 'becoming', 'metamorphosis', 'duality')
$folder = Join-Path $root 'public/art/atmospheres'
$archive = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $ZipPath).Path)
try {
    # Validate the complete collection before making any changes.
    $entries = @{}
    foreach ($name in $names) {
        $entryPath = "public/art/atmospheres/$name.webp"
        $matches = @($archive.Entries | Where-Object { $_.FullName -ceq $entryPath })
        if ($matches.Count -ne 1 -or $matches[0].Length -lt 12 -or $matches[0].Length -gt 50MB) {
            throw "Missing, ambiguous or invalid artwork entry: $entryPath"
        }
        $entry = $matches[0]
        $stream = $entry.Open()
        try {
            $header = New-Object byte[] 12
            $offset = 0
            while ($offset -lt 12) {
                $read = $stream.Read($header, $offset, 12 - $offset)
                if ($read -eq 0) { break }
                $offset += $read
            }
            if ($offset -ne 12 -or [Text.Encoding]::ASCII.GetString($header, 0, 4) -ne 'RIFF' -or [Text.Encoding]::ASCII.GetString($header, 8, 4) -ne 'WEBP') {
                throw "Invalid WebP header: $entryPath"
            }
        } finally {
            $stream.Dispose()
        }
        $entries[$name] = $entry
    }

    foreach ($name in $names) {
        $destination = Join-Path $folder "$name.webp"
        if (Test-Path -LiteralPath $destination) {
            Write-Host "Already exists; kept unchanged: $name.webp"
            continue
        }
        if ($PSCmdlet.ShouldProcess($destination, 'Install local artwork')) {
            if (-not (Test-Path -LiteralPath $folder)) {
                New-Item -ItemType Directory -Path $folder | Out-Null
            }
            [System.IO.Compression.ZipFileExtensions]::ExtractToFile($entries[$name], $destination, $false)
            Write-Host "Installed: $name.webp"
        }
    }
} finally {
    $archive.Dispose()
}
Write-Host 'No source files moved, no existing artwork overwritten, no Git or database changes performed.'
