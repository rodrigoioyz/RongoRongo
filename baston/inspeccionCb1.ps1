# B49. Read-only inspection of the committed JPEG. Derived PNGs are written outside the repository by default.
[CmdletBinding()]
param(
  [string]$Origen = (Join-Path $PSScriptRoot '../mamari/Rongorongo_C-b_Mamari.jpg'),
  [string]$Destino = (Join-Path ([IO.Path]::GetTempPath()) 'Rongorongo-B49')
)
$ErrorActionPreference = 'Stop'
$Origen = (Resolve-Path -LiteralPath $Origen).Path
if ((Get-FileHash -LiteralPath $Origen -Algorithm SHA256).Hash -ne '25fce8ac16169bcd2a4713bc28ea12fcdd48ea0558375e56ee3af93ecea5725e') {throw 'JPEG distinto del de R148.'}
Add-Type -AssemblyName System.Drawing
$imagen = [Drawing.Bitmap]::FromFile($Origen)
try {
  $carpeta = [IO.Directory]::CreateDirectory($Destino)
  $zonas = @(
    @('Cb1',1280,1300,1210,400,$false),
    @('Cb8',700,675,765,245,$true),
    @('Cb11',635,342,815,207,$false)
  )
  foreach ($zona in $zonas) {
    $marco = [Drawing.Rectangle]::new($zona[1],$zona[2],$zona[3],$zona[4])
    $recorte = $imagen.Clone($marco,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
    try {
      if ($zona[5]) { $recorte.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone) }
      $archivo = Join-Path $carpeta.FullName ($zona[0]+'.png')
      $recorte.Save($archivo,[Drawing.Imaging.ImageFormat]::Png)
      Write-Output $archivo
    } finally { $recorte.Dispose() }
  }
} finally { $imagen.Dispose() }
