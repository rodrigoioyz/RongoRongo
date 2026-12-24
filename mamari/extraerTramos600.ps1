# Recortes complementarios de la reproducción de Chauvet (1935), CC BY-SA 3.0.
param([string]$Destino=$PSScriptRoot)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$src=Join-Path $PSScriptRoot 'Rongorongo_C-a_Mamari.jpg'
if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne '33C768BE356F158F614C6181CA8D66C8542F6C6F871D16CA045EAB2F5C2D51F1') {throw 'Fuente distinta'}
$s=[Drawing.Bitmap]::FromFile($src)
try {
  foreach($d in @(@('Ca7-finV.png',1395,701,645,132,0),@('Ca8-inicioV.png',1465,603,575,145,180))){
    $r=$s.Clone([Drawing.Rectangle]::new($d[1],$d[2],$d[3],$d[4]),[Drawing.Imaging.PixelFormat]::Format24bppRgb)
    try {
      if($d[5] -eq 180){$r.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)}
      $r.Save((Join-Path $Destino $d[0]),[Drawing.Imaging.ImageFormat]::Png)
    } finally { $r.Dispose() }
  }
} finally { $s.Dispose() }
