# Generates public/og-image.png (1200x630) — social-card safe PNG version of og-image.svg.
# Usage: powershell -ExecutionPolicy Bypass -File scripts\generate-og-image.ps1
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root 'public\og-image.png'
$W = 1200; $H = 630

$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Background: diagonal obsidian gradient
$rect = New-Object System.Drawing.Rectangle(0, 0, $W, $H)
$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(8, 8, 13),
    [System.Drawing.Color]::FromArgb(22, 18, 31),
    [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
$g.FillRectangle($bgBrush, $rect)

# Soft violet glow (layered translucent ellipses)
foreach ($i in 0..14) {
    $alpha = [int](26 - $i)
    $size = 620 - $i * 26
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 152, 117, 255))
    $g.FillEllipse($brush, (980 - $size/2), (150 - $size/2), $size, $size)
    $brush.Dispose()
}
foreach ($i in 0..10) {
    $alpha = [int](18 - $i)
    $size = 420 - $i * 24
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, 104, 216, 255))
    $g.FillEllipse($brush, (120 - $size/2), (560 - $size/2), $size, $size)
    $brush.Dispose()
}

$muted = [System.Drawing.Color]::FromArgb(160, 160, 178)
$primary = [System.Drawing.Color]::FromArgb(245, 245, 250)
$violet = [System.Drawing.Color]::FromArgb(152, 117, 255)
$ice = [System.Drawing.Color]::FromArgb(104, 216, 255)

$fontSmall = New-Object System.Drawing.Font('Consolas', 19)
$g.DrawString('L E K K A L A   C H E T H A N   K U M A R   R E D D Y', $fontSmall, (New-Object System.Drawing.SolidBrush($muted)), 84, 128)

$fontBig = New-Object System.Drawing.Font('Segoe UI', 150, [System.Drawing.FontStyle]::Bold)
$g.DrawString('LCKR', $fontBig, (New-Object System.Drawing.SolidBrush($primary)), 72, 180)
$dotX = 72 + $g.MeasureString('LCKR', $fontBig).Width - 18
$g.DrawString('.', $fontBig, (New-Object System.Drawing.SolidBrush($violet)), $dotX, 180)

$fontTag = New-Object System.Drawing.Font('Segoe UI', 30, [System.Drawing.FontStyle]::Bold)
$g.DrawString('ENGINEERING IDEAS INTO DIGITAL EXPERIENCES', $fontTag, (New-Object System.Drawing.SolidBrush($ice)), 84, 395)

$fontMono = New-Object System.Drawing.Font('Consolas', 21)
$g.DrawString('THINK. BUILD. INNOVATE.', $fontMono, (New-Object System.Drawing.SolidBrush($muted)), 84, 535)

# Accent rule
$ruleBrush = New-Object System.Drawing.SolidBrush($violet)
$g.FillRectangle($ruleBrush, 84, 478, 180, 4)
$ruleBrush.Dispose()

$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)

foreach ($o in @($g, $bmp, $bgBrush, $fontSmall, $fontBig, $fontTag, $fontMono)) { $o.Dispose() }

$f = Get-Item $out
"Created: $out ($($f.Length) bytes)"
