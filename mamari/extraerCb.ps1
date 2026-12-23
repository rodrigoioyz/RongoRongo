# R149. Fuente y licencia CC BY-SA 3.0 en fuenteCb.md.
param([string]$Destino = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$src = Join-Path $PSScriptRoot 'Rongorongo_C-b_Mamari.jpg'
if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne '25FCE8AC16169BCD2A4713BC28EA12FCDD48EA0558375E56EE3AF93ECEA5725E') { throw 'Se necesita el JPEG de R148.' }
$im = [Drawing.Bitmap]::FromFile($src)
try {
    # Rectangulos en la imagen sin girar. Origen superior izquierdo.
    foreach ($b in @(@('Cb10',0,502,2504,166),@('Cb12',0,279,2504,166),
                    @('Cb10-detalle',24,502,560,166),@('Cb12-detalle',864,279,560,166))) {
        $r = [Drawing.Rectangle]::new($b[1],$b[2],$b[3],$b[4])
        $cut = $im.Clone($r,[Drawing.Imaging.PixelFormat]::Format24bppRgb)
        try {
            $cut.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone)
            $cut.Save((Join-Path $Destino ($b[0]+'.png')),[Drawing.Imaging.ImageFormat]::Png)
        } finally { $cut.Dispose() }
    }
} finally { $im.Dispose() }
