# B84. Se utilizaron vistas de 1000 px de ancho de las láminas de Barthel.
# Para reproducir con otros tamaños se escala la caja proporcionalmente.
param([string]$Pr, [string]$Qv, [string]$Salida)
Add-Type -AssemblyName System.Drawing
[void][IO.Directory]::CreateDirectory($Salida)
function Exportar-SectorCalco($archivo,$nombre,$alto,$x,$y,$w,$h) {
 $im=[Drawing.Bitmap]::FromFile($archivo)
 $destino=[Drawing.Bitmap]::new(($w*6),($h*6))
 $g=[Drawing.Graphics]::FromImage($destino)
 try {
  $g.InterpolationMode='NearestNeighbor'
  $g.PixelOffsetMode='Half'
  $origen=[Drawing.Rectangle]::new([int]($x*$im.Width/1000),[int]($y*$im.Height/$alto),[int]($w*$im.Width/1000),[int]($h*$im.Height/$alto))
  $g.DrawImage($im,[Drawing.Rectangle]::new(0,0,$w*6,$h*6),$origen,[Drawing.GraphicsUnit]::Pixel)
  $destino.Save((Join-Path $Salida $nombre),[Drawing.Imaging.ImageFormat]::Png)
 } finally {
  $g.Dispose()
  $destino.Dispose()
  $im.Dispose()
 }
}
Exportar-SectorCalco $Pr 'Pr11-par.png' 262 82 236 140 26
Exportar-SectorCalco $Qv 'Qv2-par.png' 309 0 35 140 31
