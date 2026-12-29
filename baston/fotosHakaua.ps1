# B189. pwsh -File baston/fotosHakaua.ps1 -BFoto ... -BCalco ... -CFoto ... -CCalco ... [-Verificar]
param(
    [Parameter(Mandatory=$true)][string]$BFoto,
    [Parameter(Mandatory=$true)][string]$BCalco,
    [Parameter(Mandatory=$true)][string]$CFoto,
    [Parameter(Mandatory=$true)][string]$CCalco,
    [switch]$Verificar
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
function Exportar-DetalleHakaua {
    param([string]$Nombre,[string]$Archivo,[string]$Huella,[int]$X,[int]$Y,[int]$Ancho,[int]$Alto,[int]$Giro=0)
    if ((Get-FileHash -LiteralPath $Archivo -Algorithm SHA256).Hash -ne $Huella) { throw "Fuente distinta $Nombre" }
    $img = [Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Archivo).Path)
    $detalle = $img.Clone([Drawing.Rectangle]::new($X,$Y,$Ancho,$Alto),$img.PixelFormat)
    if ($Giro -eq 180) { $detalle.RotateFlip([Drawing.RotateFlipType]::Rotate180FlipNone) }
    $ruta = Join-Path $PSScriptRoot "marcas/$Nombre.png"
    try {
        if ($Verificar) {
            $publicado = [Drawing.Bitmap]::FromFile($ruta)
            try {
                if ($publicado.Width -ne $Ancho -or $publicado.Height -ne $Alto) { throw "Dimensiones $Nombre" }
                for ($j=0; $j -lt $Alto; $j++) {
                    for ($i=0; $i -lt $Ancho; $i++) {
                        if ($publicado.GetPixel($i,$j).ToArgb() -ne $detalle.GetPixel($i,$j).ToArgb()) { throw "Diferencia $Nombre $i $j" }
                    }
                }
            } finally { $publicado.Dispose() }
        } else {
            $detalle.Save($ruta,[Drawing.Imaging.ImageFormat]::Png)
        }
    } finally { $detalle.Dispose();$img.Dispose() }
    Write-Output "OK $Nombre"
}
Exportar-DetalleHakaua 'Bv3-hakaua' $BFoto '66DE8DCC9E15302A17CD03BA0392DE247979CD9B2F65F3688B7D251416BCB361' 530 330 165 61
Exportar-DetalleHakaua 'Bv3-hakaua-calco' $BCalco '7C55229128F39726F1A7A9DEEEF67FFEB2795CCD635FF3B42FEB688672F0241B' 403 80 155 34
Exportar-DetalleHakaua 'Cb4-hakaua' $CFoto '25FCE8AC16169BCD2A4713BC28EA12FCDD48EA0558375E56EE3AF93ECEA5725E' 1848 1154 587 177 180
Exportar-DetalleHakaua 'Cb4-hakaua-calco' $CCalco '21DC6F715D068A9AE45FB0E0F9DD312371D7DDB5F913C82A75A09A0CDD0AF0E4' 0 97 145 34
