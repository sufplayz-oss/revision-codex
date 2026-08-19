Add-Type -AssemblyName System.Drawing

function New-Icon($size, $path) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

  # background: rounded square, deep green
  $bg = [System.Drawing.Color]::FromArgb(255, 0x2f, 0x54, 0x40)
  $brush = New-Object System.Drawing.SolidBrush $bg
  $radius = [int]($size * 0.22)
  $rect = New-Object System.Drawing.Rectangle 0, 0, $size, $size
  $path2 = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $radius * 2
  $path2.AddArc($rect.X, $rect.Y, $d, $d, 180, 90)
  $path2.AddArc($rect.Right - $d, $rect.Y, $d, $d, 270, 90)
  $path2.AddArc($rect.Right - $d, $rect.Bottom - $d, $d, $d, 0, 90)
  $path2.AddArc($rect.X, $rect.Bottom - $d, $d, $d, 90, 90)
  $path2.CloseFigure()
  $g.FillPath($brush, $path2)

  # monogram "R"
  $fontSize = [single]($size * 0.52)
  $font = [System.Drawing.Font]::new("Georgia", $fontSize, [System.Drawing.FontStyle]::Regular)
  $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(255, 0xfb, 0xfb, 0xf6))
  $format = [System.Drawing.StringFormat]::new()
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $layoutRect = [System.Drawing.RectangleF]::new(0, [single](-$size*0.03), [single]$size, [single]$size)
  $g.DrawString("R", $font, $textBrush, $layoutRect, $format)

  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
New-Item -ItemType Directory -Force -Path (Join-Path $root "icons") | Out-Null
New-Icon 512 (Join-Path $root "icons\icon-512.png")
New-Icon 192 (Join-Path $root "icons\icon-192.png")
New-Icon 180 (Join-Path $root "icons\apple-touch-icon.png")
Write-Host "Icons generated."
