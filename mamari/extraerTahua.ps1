# R126. El archivo fuente y la licencia se identifican en fotoTahua.md.
param([Parameter(Mandatory=$true)][string]$Foto)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if ((Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash -ne 'E2D351650D6C41FEF4E305F658DDD99C64C495543CD886EB846B937A54FC7910') {throw 'Use la edicion de 3151 por 1231 registrada en R126.'}
$source = [System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
    foreach ($box in @(@('Ab1',2310,1000,665,185),@('Ab4',1160,540,430,205))) {
        $region = [System.Drawing.Rectangle]::new($box[1],$box[2],$box[3],$box[4])
        $piece = $source.Clone($region,[System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
        try {
            if ($box[0] -eq 'Ab4') { $piece.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
            $piece.Save((Join-Path $PSScriptRoot ('Tahua-'+$box[0]+'.png')),[System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $piece.Dispose() }
    }
} finally { $source.Dispose() }
