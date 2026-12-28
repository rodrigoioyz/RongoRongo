# Windows PowerShell. Usar la copia indicada de 1000 x 358 y una carpeta de salida.
param([Parameter(Mandatory=$true)][string]$Foto,[Parameter(Mandatory=$true)][string]$Salida)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if ((Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash -ne 'CCC6C1BDC63203A947B09D989388AA4520E518057476BEE200F64B98CFB7DB33') {
    throw 'Esta copia no coincide con la referencia. Véanse las coordenadas en detalle088.md.'
}
$im = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
    foreach ($v in @(@('Ev4',844,188,180), @('Ev5',205,142,0))) {
        $archivo = Join-Path $Salida ($v[0]+'-088.png')
        $dest = New-Object System.Drawing.Bitmap 816,252
        try {
            $gr = [System.Drawing.Graphics]::FromImage($dest)
            try {
                $gr.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
                $gr.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
                $gr.DrawImage($im,[System.Drawing.Rectangle]::new(0,0,816,252),$v[1],$v[2],136,42,[System.Drawing.GraphicsUnit]::Pixel)
            } finally { $gr.Dispose() }
            if ($v[3] -eq 180) { $dest.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
            $dest.Save($archivo,[System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $dest.Dispose() }
    }
} finally { $im.Dispose() }
