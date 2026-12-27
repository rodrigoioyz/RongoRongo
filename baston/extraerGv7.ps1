# B121. Desde la raiz ejecutar pwsh -File baston/extraerGv7.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$origen = Join-Path $PSScriptRoot '../mamari/Rongorongo_G-v_Small_Santiago.jpg'
if ((Get-FileHash -LiteralPath $origen -Algorithm SHA256).Hash -ne '2BE0EF448E2EA8295932CFBC75AE0183E24310A983E32ABB30B58C025F158E74') { throw 'Imagen fuente diferente' }
$foto = [Drawing.Image]::FromFile((Resolve-Path -LiteralPath $origen).Path)
$salida = [Drawing.Bitmap]::new(1536,232)
$dibujo = [Drawing.Graphics]::FromImage($salida)
try {
    $fuente = [Drawing.Rectangle]::new(462,135,768,116)
    $destino = [Drawing.Rectangle]::new(0,0,1536,232)
    $dibujo.DrawImage($foto,$destino,$fuente,[Drawing.GraphicsUnit]::Pixel)
    $salida.Save((Join-Path $PSScriptRoot 'Gv7-730.png'),[Drawing.Imaging.ImageFormat]::Png)
} finally {
    $dibujo.Dispose()
    $salida.Dispose()
    $foto.Dispose()
}
