# B87. Barthel_I.png con dimensiones de 2835 por 617.
param([string]$I, [string]$Salida)
Add-Type -AssemblyName System.Drawing
[void][IO.Directory]::CreateDirectory($Salida)
function Exportar-SectorCalco($archivo,$nombre,$alto,$x,$y,$w,$h) {
 $im=[Drawing.Bitmap]::FromFile($archivo)
 $destino=[Drawing.Bitmap]::new(($w*6),($h*6))
 $g=[Drawing.Graphics]::FromImage($destino)
 try {
  $g.InterpolationMode='NearestNeighbor'
  $g.PixelOffsetMode='Half'
  $origen=[Drawing.Rectangle]::new([int]($x*$im.Width/2835),[int]($y*$im.Height/$alto),[int]($w*$im.Width/2835),[int]($h*$im.Height/$alto))
  $g.DrawImage($im,[Drawing.Rectangle]::new(0,0,$w*6,$h*6),$origen,[Drawing.GraphicsUnit]::Pixel)
  $destino.Save((Join-Path $Salida $nombre),[Drawing.Imaging.ImageFormat]::Png)
 } finally {
  $g.Dispose()
  $destino.Dispose()
  $im.Dispose()
 }
}
Exportar-SectorCalco $I 'I4-090.png' 617 2040 133 86 42
Exportar-SectorCalco $I 'I7-090.png' 617 1292 265 86 42
Exportar-SectorCalco $I 'I8-499.png' 617 596 309 188 42
