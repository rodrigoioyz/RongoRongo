# B166. pwsh -File baston/fotosNoventa.ps1 -Honolulu ruta/al/JPG -Ta ruta/al/PNG [-Verificar]
param(
    [Parameter(Mandatory=$true)][string]$Honolulu,
    [Parameter(Mandatory=$true)][string]$Ta,
    [switch]$Verificar
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
function Exportar-DetalleNoventa {
    param([string]$Nombre,[string]$Archivo,[string]$Huella,[int]$X,[int]$Y,[int]$Ancho,[int]$Alto)
    if ((Get-FileHash -LiteralPath $Archivo -Algorithm SHA256).Hash -ne $Huella) { throw "Fuente distinta $Nombre" }
    $img = [Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Archivo).Path)
    $detalle = $img.Clone([Drawing.Rectangle]::new($X,$Y,$Ancho,$Alto),$img.PixelFormat)
    $ruta = Join-Path $PSScriptRoot "marcas/$Nombre.png"
    try {
        if ($Verificar) {
            $publicado = [Drawing.Bitmap]::FromFile($ruta)
            try {
                if ($publicado.Width -ne $Ancho -or $publicado.Height -ne $Alto) { throw "Dimensiones $Nombre" }
                for ($j=0; $j -lt $Alto; $j++) {
                    for ($i=0; $i -lt $Ancho; $i++) {
                        if ($publicado.GetPixel($i,$j).ToArgb() -ne $img.GetPixel(($X+$i),($Y+$j)).ToArgb()) { throw "Diferencia $Nombre $i $j" }
                    }
                }
            } finally { $publicado.Dispose() }
        } else {
            $detalle.Save($ruta,[Drawing.Imaging.ImageFormat]::Png)
        }
    } finally { $detalle.Dispose();$img.Dispose() }
    Write-Output "OK $Nombre"
}
Exportar-DetalleNoventa 'Gv3-090f' (Join-Path $PSScriptRoot '../mamari/Rongorongo_G-v_Small_Santiago.jpg') '2BE0EF448E2EA8295932CFBC75AE0183E24310A983E32ABB30B58C025F158E74' 283 490 526 134
Exportar-DetalleNoventa 'T5-090' $Honolulu '971916283f85e0667b2719d1eed0124bad7b765f4ef2efddac8eca5aa62499e3' 439 832 799 357
Exportar-DetalleNoventa 'T5-090-Barthel' $Ta '7a7b39f7f7cea09dcda81d2f1a2af2010a4141384fb97a597504df03781f8f53' 100 291 378 66
