# Regenerate the committed PWA PNGs on Windows: powershell -File build/generatePwaAssets.ps1
& node --experimental-strip-types (Join-Path $PSScriptRoot 'generatePwaThemes.mjs')
if ($LASTEXITCODE -ne 0) { throw 'Could not generate PWA theme colors' }
Add-Type -AssemblyName System.Drawing

$fixedColors = @{
    background = '#ffffff'
    grid = '#c9d3e3'
    red = '#f4212e'
    orange = '#ff7300'
    yellow = '#ffc400'
    purple = '#8b1ef0'
    blue = '#0a6cff'
    green = '#00b548'
}
$spectrum = @($fixedColors.red, $fixedColors.orange, $fixedColors.yellow, $fixedColors.purple, $fixedColors.blue, $fixedColors.green)
$assetDirectory = Join-Path $PSScriptRoot '../public/pwa'
New-Item -ItemType Directory -Force -Path $assetDirectory | Out-Null

function Color($hex) { return [System.Drawing.ColorTranslator]::FromHtml($hex) }

function Draw-Icon($graphics, [float]$x, [float]$y, [float]$size) {
    [float]$scale = $size / 512
    $card = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $radius = 146 * $scale
    $card.AddArc($x, $y, $radius * 2, $radius * 2, 180, 90)
    $card.AddArc($x + $size - $radius * 2, $y, $radius * 2, $radius * 2, 270, 90)
    $card.AddArc($x + $size - $radius * 2, $y + $size - $radius * 2, $radius * 2, $radius * 2, 0, 90)
    $card.AddArc($x, $y + $size - $radius * 2, $radius * 2, $radius * 2, 90, 90)
    $card.CloseFigure()
    $whiteBrush = [System.Drawing.SolidBrush]::new((Color $fixedColors.background))
    $graphics.FillPath($whiteBrush, $card)
    $whiteBrush.Dispose()

    $graphics.SetClip($card)
    $gridPen = [System.Drawing.Pen]::new((Color $fixedColors.grid), [Math]::Max(1, 2 * $scale))
    foreach ($offset in @(146, 206, 256, 306, 366)) {
        $graphics.DrawLine($gridPen, $x, $y + $offset * $scale, $x + $size, $y + $offset * $scale)
    }
    foreach ($offset in @(50.7, 160.7, 264.7, 374.7, 461.3)) {
        $graphics.DrawLine($gridPen, $x + $offset * $scale, $y, $x + $offset * $scale, $y + $size)
    }
    $graphics.DrawEllipse($gridPen, $x + 50.7 * $scale, $y + 146 * $scale, 220 * $scale, 220 * $scale)
    $graphics.DrawEllipse($gridPen, $x + 110.7 * $scale, $y + 206 * $scale, 100 * $scale, 100 * $scale)
    $graphics.DrawEllipse($gridPen, $x + 264.7 * $scale, $y + 146 * $scale, 220 * $scale, 220 * $scale)
    $graphics.DrawEllipse($gridPen, $x + 324.7 * $scale, $y + 206 * $scale, 100 * $scale, 100 * $scale)
    $gridPen.Dispose()
    $graphics.ResetClip()

    $arcPen = [System.Drawing.Pen]::new((Color $fixedColors.red), 60 * $scale)
    $arcPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $arcPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $arcBoxLeft = [System.Drawing.RectangleF]::new($x + 80.7 * $scale, $y + 176 * $scale, 160 * $scale, 160 * $scale)
    $arcBoxRight = [System.Drawing.RectangleF]::new($x + 294.7 * $scale, $y + 176 * $scale, 160 * $scale, 160 * $scale)
    for ($index = 0; $index -lt 3; $index++) {
        $arcPen.Color = Color $spectrum[$index]
        # GDI+ uses 0° at the right and positive angles clockwise. Start at
        # the upper-right so the three segments form a C open to the right.
        $graphics.DrawArc($arcPen, $arcBoxLeft, 315 - ($index * 90), -90)
        $arcPen.Color = Color $spectrum[$index + 3]
        $graphics.DrawArc($arcPen, $arcBoxRight, 315 - ($index * 90), -90)
    }
    $arcPen.Dispose()

    $borderPen = [System.Drawing.Pen]::new((Color $fixedColors.grid), 6 * $scale)
    $graphics.DrawPath($borderPen, $card)
    $borderPen.Dispose()
    $card.Dispose()
}

function Save-Image([string]$name, [int]$width, [int]$height, [bool]$splash, [bool]$rounded = $false) {
    $bitmap = [System.Drawing.Bitmap]::new($width, $height)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $surface = Color $(if ($splash) { $brandColors.background } else { $fixedColors.background })
    if ($rounded) { $graphics.Clear([System.Drawing.Color]::Transparent) } else { $graphics.Clear($surface) }
    $markSize = if ($splash) { [float]($width * 0.22) } else { [float]$width }
    Draw-Icon $graphics (($width - $markSize) / 2) (($height - $markSize) / 2) $markSize
    $bitmap.Save((Join-Path $assetDirectory $name), [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $bitmap.Dispose()
}

function Save-BrandAssets([bool]$includeIcon) {
    if ($includeIcon) {
        Save-Image 'icon-180.png' 180 180 $false
        foreach ($size in @(192, 512)) { Save-Image "icon-$size.png" $size $size $false $true }
        Save-Image 'icon-maskable-512.png' 512 512 $false
    }
    foreach ($dimensions in @(@(750,1334),@(1125,2436),@(1170,2532),@(1179,2556),@(1206,2622),@(1242,2688),@(1284,2778),@(1290,2796),@(1320,2868),@(1536,2048),@(1620,2160),@(1640,2360),@(1668,2388),@(1668,2420),@(2048,2732),@(2064,2752))) {
        $w, $h = $dimensions
        Save-Image "splash-$w-$h.png" $w $h $true
        Save-Image "splash-$h-$w.png" $h $w $true
    }
}

$brandColors = @{ background = '#f6f4ed' }
Save-BrandAssets $true
