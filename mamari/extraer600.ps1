# Lectura de la reproducción de Chauvet. Conserva la resolución original.
param([string]$Destino=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$src=Join-Path $PSScriptRoot 'Rongorongo_C-a_Mamari.jpg'
if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne '33C768BE356F158F614C6181CA8D66C8542F6C6F871D16CA045EAB2F5C2D51F1') {throw 'Fuente distinta'}
$s=[Drawing.Bitmap]::FromFile($src)
try {
  $r=$s.Clone([Drawing.Rectangle]::new(560,601,410,140),[Drawing.Imaging.PixelFormat]::Format24bppRgb)
  try {
    $r.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)
    $r.Save((Join-Path $Destino 'Ca8-600.png'),[Drawing.Imaging.ImageFormat]::Png)
    $lineas=foreach($y in 62..90){
      $v=foreach($x in 43..274){$r.GetPixel($x,$y).R}
      (@($y)+$v) -join ','
    }
    [IO.File]::WriteAllText((Join-Path $Destino 'perfiles600.csv'),($lineas -join "`n")+"`n",[Text.UTF8Encoding]::new($false))
  } finally { $r.Dispose() }
} finally { $s.Dispose() }
