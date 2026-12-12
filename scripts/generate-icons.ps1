# Generates public/apple-touch-icon.png (180x180) and public/favicon.ico (32+48 PNG entries).
# Usage: powershell -ExecutionPolicy Bypass -File scripts\generate-icons.ps1
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot

function New-IconBitmap([int]$Size) {
    $bmp = New-Object System.Drawing.Bitmap($Size, $Size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $rect = New-Object System.Drawing.Rectangle(0, 0, $Size, $Size)
    $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        $rect,
        [System.Drawing.Color]::FromArgb(16, 16, 24),
        [System.Drawing.Color]::FromArgb(8, 8, 13),
        [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
    $g.FillRectangle($bg, $rect)

    $fontSize = $Size * 0.46
    $font = New-Object System.Drawing.Font('Segoe UI', $fontSize, [System.Drawing.FontStyle]::Bold)
    $white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 245, 250))
    $violet = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(152, 117, 255))

    $wL = $g.MeasureString('L', $font).Width
    $wDot = $g.MeasureString('.', $font).Width
    $startX = ($Size - ($wL + $wDot)) / 2
    $startY = ($Size - $fontSize * 1.35) / 2

    $g.DrawString('L', $font, $white, $startX, $startY)
    $g.DrawString('.', $font, $violet, $startX + $wL - $fontSize * 0.08, $startY)

    $g.Dispose(); $bg.Dispose(); $font.Dispose(); $white.Dispose(); $violet.Dispose()
    return $bmp
}

function To-PngBytes([System.Drawing.Bitmap]$Bmp) {
    $ms = New-Object System.IO.MemoryStream
    $Bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
    $bytes = $ms.ToArray()
    $ms.Dispose()
    # Unary comma stops PowerShell from enumerating/unwrapping the byte array
    return ,$bytes
}

# apple-touch-icon.png (180x180, full-bleed — iOS applies its own mask)
$bmp180 = New-IconBitmap 180
$applePath = Join-Path $root 'public\apple-touch-icon.png'
$bmp180.Save($applePath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp180.Dispose()

# favicon.ico with 32x32 + 48x48 PNG entries
[byte[]]$png32 = To-PngBytes (New-IconBitmap 32)
[byte[]]$png48 = To-PngBytes (New-IconBitmap 48)
"PNG payloads: 32px=$($png32.Length) bytes, 48px=$($png48.Length) bytes"
$icoPath = Join-Path $root 'public\favicon.ico'
$fs = [System.IO.File]::Create($icoPath)
$bw = New-Object System.IO.BinaryWriter($fs)
$bw.Write([uint16]0)   # reserved
$bw.Write([uint16]1)   # type: icon
$bw.Write([uint16]2)   # entry count
$headerSize = 6 + 16 * 2
$entries = @(@{ Size = 32; Data = $png32 }, @{ Size = 48; Data = $png48 })
$offset = $headerSize
foreach ($e in $entries) {
    $bw.Write([byte]$e.Size)
    $bw.Write([byte]$e.Size)
    $bw.Write([byte]0)
    $bw.Write([byte]0)
    $bw.Write([uint16]1)
    $bw.Write([uint16]32)
    $bw.Write([uint32]$e.Data.Length)
    $bw.Write([uint32]$offset)
    $offset += $e.Data.Length
}
foreach ($e in $entries) { $bw.Write([byte[]]$e.Data) }
$bw.Dispose(); $fs.Dispose()

"Created: $applePath ($((Get-Item $applePath).Length) bytes)"
"Created: $icoPath ($((Get-Item $icoPath).Length) bytes)"
