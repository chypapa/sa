# Оптимизация фотографий из папки img/ для сайта (встроенные средства Windows, без установки программ).
# Запуск:  powershell -ExecutionPolicy Bypass -File scripts\optimize-images.ps1
# Результат: уменьшенные JPEG и assets/img/manifest.json (размеры и цвета для лоадеров).
param(
  [string]$Src = (Join-Path $PSScriptRoot '..\img'),
  [string]$Out = (Join-Path $PSScriptRoot '..\assets\img')
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

New-Item -ItemType Directory -Force -Path $Out | Out-Null

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

function Get-Oriented([string]$path) {
  $img = [System.Drawing.Image]::FromFile($path)
  if ($img.PropertyIdList -contains 0x0112) {
    $o = $img.GetPropertyItem(0x0112).Value[0]
    switch ($o) {
      3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
      6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
      8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
    }
  }
  return $img
}

function Get-CropRect($img, $crop) {
  # crop = @{ ratio = w/h; cx = 0..1; cy = 0..1 } or $null
  # NB: PowerShell variable names are case-insensitive, so keep image and crop sizes distinct
  $imgW = $img.Width; $imgH = $img.Height
  if ($null -eq $crop) { return New-Object System.Drawing.Rectangle 0, 0, $imgW, $imgH }
  $r = [double]$crop.ratio
  if (($imgW / $imgH) -gt $r) { $cropH = $imgH; $cropW = [int][Math]::Round($imgH * $r) } else { $cropW = $imgW; $cropH = [int][Math]::Round($imgW / $r) }
  $x = [int][Math]::Round($crop.cx * $imgW - $cropW / 2); $y = [int][Math]::Round($crop.cy * $imgH - $cropH / 2)
  $x = [Math]::Max(0, [Math]::Min($imgW - $cropW, $x)); $y = [Math]::Max(0, [Math]::Min($imgH - $cropH, $y))
  return New-Object System.Drawing.Rectangle $x, $y, $cropW, $cropH
}

function Save-Resized($img, $rect, [int]$width, [string]$file, [int]$quality, [bool]$grade = $false) {
  $height = [int][Math]::Round($rect.Height * $width / $rect.Width)
  $bmp = New-Object System.Drawing.Bitmap $width, $height
  $bmp.SetResolution(72, 72)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $attr = New-Object System.Drawing.Imaging.ImageAttributes
  $attr.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
  if ($grade) {
    # общая цветокоррекция серии: насыщенность 88%, лёгкий холодный сдвиг
    $sat = 0.88; $lr = (1 - $sat) * 0.3086; $lg = (1 - $sat) * 0.6094; $lb = (1 - $sat) * 0.082
    $cm = New-Object System.Drawing.Imaging.ColorMatrix
    $cm.Matrix00 = $lr + $sat; $cm.Matrix01 = $lr; $cm.Matrix02 = $lr
    $cm.Matrix10 = $lg; $cm.Matrix11 = $lg + $sat; $cm.Matrix12 = $lg
    $cm.Matrix20 = $lb; $cm.Matrix21 = $lb; $cm.Matrix22 = $lb + $sat
    $cm.Matrix33 = 1; $cm.Matrix44 = 1
    $cm.Matrix40 = -0.015; $cm.Matrix41 = 0.0; $cm.Matrix42 = 0.02
    $attr.SetColorMatrix($cm)
  }
  $dest = New-Object System.Drawing.Rectangle 0, 0, $width, $height
  $g.DrawImage($img, $dest, $rect.X, $rect.Y, $rect.Width, $rect.Height, [System.Drawing.GraphicsUnit]::Pixel, $attr)
  $params = New-Object System.Drawing.Imaging.EncoderParameters 1
  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$quality)
  $bmp.Save((Join-Path $Out $file), $jpegCodec, $params)
  $g.Dispose(); $bmp.Dispose(); $attr.Dispose()
  return @{ file = $file; w = $width; h = $height }
}

function Hex($c) { return ('#{0:x2}{1:x2}{2:x2}' -f $c.R, $c.G, $c.B) }

function Get-Palette($img, $rect) {
  $n = 6
  $bmp = New-Object System.Drawing.Bitmap $n, $n
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $n, $n), $rect.X, $rect.Y, $rect.Width, $rect.Height, [System.Drawing.GraphicsUnit]::Pixel)
  $px = @(); $sr = 0; $sg = 0; $sb = 0
  for ($y = 0; $y -lt $n; $y++) { for ($x = 0; $x -lt $n; $x++) { $c = $bmp.GetPixel($x, $y); $px += $c; $sr += $c.R; $sg += $c.G; $sb += $c.B } }
  $g.Dispose(); $bmp.Dispose()
  $cnt = $px.Count
  $lum = { param($c) 0.2126 * $c.R + 0.7152 * $c.G + 0.0722 * $c.B }
  $sat = { param($c) $mx = [Math]::Max($c.R, [Math]::Max($c.G, $c.B)); $mn = [Math]::Min($c.R, [Math]::Min($c.G, $c.B)); if ($mx -eq 0) { 0 } else { ($mx - $mn) / $mx } }
  $byLum = $px | Sort-Object { & $lum $_ }
  $bySat = $px | Sort-Object { - (& $sat $_) * ((& $lum $_) + 40) }
  return [ordered]@{
    avg   = ('#{0:x2}{1:x2}{2:x2}' -f [int]($sr / $cnt), [int]($sg / $cnt), [int]($sb / $cnt))
    dark  = Hex $byLum[[int][Math]::Floor($cnt * 0.15)]
    mid   = Hex $byLum[[int][Math]::Floor($cnt * 0.5)]
    light = Hex $byLum[[int][Math]::Floor($cnt * 0.9)]
    vivid = Hex $bySat[0]
  }
}

# name, source, variants: @( @{ suffix; crop; widths; q } )
$jobs = @(
  @{ name = 'lab-microscope'; src = 'hero-img.jpg'; variants = @(@{ suffix = ''; crop = $null; widths = @(2400, 1280); q = 80 }) },
  @{ name = 'lab-analyzer'; src = 'horizont-scroll.jpg'; variants = @(@{ suffix = ''; crop = $null; widths = @(2400, 1280); q = 80 }) },
  @{ name = 'lab-autosampler'; src = 'julia-koblitz-3-ELU86CTWM-unsplash.jpg'; variants = @(@{ suffix = ''; crop = $null; widths = @(2400, 1280); q = 80 }) },
  @{ name = 'lab-tubes'; src = 'marvin-radke-VJgPpvmTKOQ-unsplash.jpg'; variants = @(
      @{ suffix = ''; crop = @{ ratio = 1.5; cx = 0.5; cy = 0.25 }; widths = @(2400, 1280); q = 80 },
      @{ suffix = '-portrait'; crop = @{ ratio = 0.75; cx = 0.5; cy = 0.44 }; widths = @(1100); q = 80 }) },
  @{ name = 'lab-tray'; src = 'pexels-pavel-danilyuk-8442020.jpg'; variants = @(
      @{ suffix = ''; crop = @{ ratio = 1.5; cx = 0.5; cy = 0.47 }; widths = @(2400, 1280); q = 80 },
      @{ suffix = '-portrait'; crop = @{ ratio = 0.75; cx = 0.5; cy = 0.50 }; widths = @(1100); q = 80 }) },
  @{ name = 'rnimu-building'; src = 'fe9301db-b243-43d1-b382-48d1ca8dbb85.png'; variants = @(@{ suffix = ''; crop = $null; widths = @(1680, 960); q = 84 }) },
  # новая серия (img, октябрь): одинаковая цветокоррекция
  @{ name = 'hero-genome'; src = 'image 260.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 }) },
  @{ name = 'hero-microscope-top'; src = 'image 247.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 }) },
  @{ name = 'hero-pipette'; src = 'image 259.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 }) },
  @{ name = 'hero-scientist'; src = 'image 246.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 }) },
  @{ name = 'hero-flask'; src = 'image 266.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 }) },
  @{ name = 'support-specialist'; src = 'image 254.png'; grade = $true; variants = @(
      @{ suffix = ''; crop = $null; widths = @(1792, 1280); q = 84 },
      @{ suffix = '-portrait'; crop = @{ ratio = 0.8; cx = 0.6; cy = 0.5 }; widths = @(800); q = 84 }) },
  @{ name = 'svc-robot'; src = 'image 265.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1280); q = 84 }) },
  @{ name = 'svc-plates'; src = 'image 261.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1280); q = 84 }) },
  @{ name = 'svc-colonies'; src = 'image 274.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1280); q = 84 }) },
  @{ name = 'svc-equipment'; src = 'image 248.png'; grade = $true; variants = @(@{ suffix = ''; crop = $null; widths = @(1280); q = 84 }) }
)

$manifest = [ordered]@{}
foreach ($job in $jobs) {
  $img = Get-Oriented (Join-Path $Src $job.src)
  $entry = [ordered]@{ source = $job.src; original = "$($img.Width)x$($img.Height)" }
  foreach ($v in $job.variants) {
    $rect = Get-CropRect $img $v.crop
    $files = @()
    foreach ($w in $v.widths) {
      $tw = [Math]::Min($w, $rect.Width)
      $files += Save-Resized $img $rect $tw ("{0}{1}-{2}.jpg" -f $job.name, $v.suffix, $w) $v.q ([bool]$job.grade)
    }
    $key = if ($v.suffix -eq '') { 'main' } else { $v.suffix.TrimStart('-') }
    $entry[$key] = [ordered]@{ files = $files; palette = (Get-Palette $img $rect) }
  }
  $img.Dispose()
  $manifest[$job.name] = $entry
  Write-Output ("done {0}" -f $job.name)
}
$manifest | ConvertTo-Json -Depth 8 | Out-File -Encoding utf8 (Join-Path $Out 'manifest.json')
Get-ChildItem $Out | Select-Object Name, @{ n = 'KB'; e = { [int]($_.Length / 1KB) } } | Format-Table -AutoSize | Out-String
