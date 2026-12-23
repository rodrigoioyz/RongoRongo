# R125. El archivo fuente y la licencia se identifican en fotoBr2.md.
param([Parameter(Mandatory=$true)][string]$Foto)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if ((Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash -ne 'C45618AA0C3BBA23EBCBCABEE2C1CE065AF8B66FF72BB807902D12E6597A6A17') {throw 'Use la edicion de 3504 por 1440 registrada en R125.'}
$source = [System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
    foreach ($box in @(@(8,2721,1059),@(12,2311,1075),@(17,1954,1113),@(21,1584,1125))) {
        $region = [System.Drawing.Rectangle]::new($box[1],$box[2],208,170)
        $piece = $source.Clone($region,[System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
        try {
            $piece.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone)
            $piece.Save((Join-Path $PSScriptRoot ('Br2-G'+$box[0]+'.png')),[System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $piece.Dispose() }
    }
} finally { $source.Dispose() }
