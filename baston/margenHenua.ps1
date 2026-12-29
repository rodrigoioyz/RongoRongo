# Windows PowerShell. Usar la copia indicada de 1000 x 358 y una carpeta de salida.
param([Parameter(Mandatory=$true)][string]$Foto,[Parameter(Mandatory=$true)][string]$Salida)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
if ((Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash -ne 'CCC6C1BDC63203A947B09D989388AA4520E518057476BEE200F64B98CFB7DB33') {
    throw 'Esta copia no coincide con la referencia. Véanse las coordenadas en margenHenua.md.'
}
$im = [System.Drawing.Image]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
    foreach ($v in @(@('Ev4-001V',245,186,180,145,40), @('Ev6-013',66,102,180,156,45))) {
        $archivo = Join-Path $Salida ($v[0]+'.png')
        $dest = New-Object System.Drawing.Bitmap ($v[4]*5),($v[5]*5)
        try {
            $gr = [System.Drawing.Graphics]::FromImage($dest)
            try {
                $gr.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
                $gr.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
                $gr.DrawImage($im,[System.Drawing.Rectangle]::new(0,0,($v[4]*5),($v[5]*5)),$v[1],$v[2],$v[4],$v[5],[System.Drawing.GraphicsUnit]::Pixel)
            } finally { $gr.Dispose() }
            if ($v[3] -eq 180) { $dest.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
            $dest.Save($archivo,[System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $dest.Dispose() }
    }
} finally { $im.Dispose() }
