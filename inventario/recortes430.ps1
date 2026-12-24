# R230. Recortes a escala nativa de las reproducciones de Chauvet.
param([string]$Directorio = (Join-Path $PSScriptRoot '..\mamari'))
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
function Exportar-DetalleTahua([string]$parte, [string]$sha, [array]$ventanas) {
  $ruta = Join-Path $Directorio "Rongorongo_A-b_Tahua_$parte.jpg"
  if ((Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash -ne $sha) { throw "Fuente distinta en $parte" }
  $foto = [System.Drawing.Bitmap]::new($ruta)
  try {
    foreach ($v in $ventanas) {
      $nombre,$x,$y,$giro = $v
      $rect = [System.Drawing.Rectangle]::new($x,$y,360,166)
      $detalle = $foto.Clone($rect,$foto.PixelFormat)
      try {
        if ($giro) { $detalle.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
        $detalle.Save((Join-Path $PSScriptRoot "Tahua-$nombre.png"),[System.Drawing.Imaging.ImageFormat]::Png)
      } finally { $detalle.Dispose() }
    }
  } finally { $foto.Dispose() }
}
Exportar-DetalleTahua 'right' 'CEB3C0BFCDF6A578AA6EE4DD94FE606FEE2CE1550F5A3C222253080C78CD12ED' @(
  @('430',2190,625,$false),
  @('431',1945,487,$true),
  @('631',2830,487,$true)
)
Exportar-DetalleTahua 'center' 'E2D351650D6C41FEF4E305F658DDD99C64C495543CD886EB846B937A54FC7910' @(
  @('630',793,715,$false),
  @('445',1805,413,$false)
)
