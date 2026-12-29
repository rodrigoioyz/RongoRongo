# B460. Lee las tres copias PNG indicadas en trazoCierre.md. No las modifica.
param([string]$Directorio=$PSScriptRoot,[switch]$Verificar)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
function Medir-IntervaloGlifos {
    param([string]$id,[string]$nombre,[int]$a,[int]$b,[int]$y0,[int]$y1,[int]$corte)
    $path=Join-Path $Directorio ("figuraDoble"+$nombre+".png")
    $im=[Drawing.Bitmap]::FromFile($path)
    try {
        $perfil=foreach ($x in $a..$b) {
            $v=255
            foreach ($y in $y0..$y1) { $v=[Math]::Min($v,[int]$im.GetPixel($x,$y).R) }
            $v
        }
        $series=foreach ($u in 96,128,160,192,224) {
            $izq=$corte
            $der=$corte+1
            while ($izq -ge $a -and $perfil[$izq-$a] -ge $u) { $izq-- }
            while ($der -le $b -and $perfil[$der-$a] -ge $u) { $der++ }
            if ($izq -lt $a -or $der -gt $b) { throw "Sin ambos bordes $id a $u" }
            [ordered]@{umbral=$u;fin=$izq;inicio=$der;libres=($der-$izq-1)}
        }
        [ordered]@{id=$id;archivo=$nombre;sha256=(Get-FileHash -LiteralPath $path).Hash;dim=@($im.Width,$im.Height);x=@($a,$b);y=@($y0,$y1);corte=$corte;rojo=$perfil;datos=$series}
    } finally { $im.Dispose() }
}
$datos=@(
    Medir-IntervaloGlifos 'Aa5 primero' Aa 383 394 80 96 389
    Medir-IntervaloGlifos 'Gr8' Gr 503 515 264 293 509
    Medir-IntervaloGlifos 'Va' fva 105 142 2 52 122
    Medir-IntervaloGlifos 'Aa5 segundo' Aa 442 454 80 96 448
    Medir-IntervaloGlifos 'Aa5 despues de 008' Aa 431 446 80 96 438
    Medir-IntervaloGlifos 'Aa5 dentro de 011.010' Aa 440 447 80 96 443
    Medir-IntervaloGlifos 'Aa6 despues de 430.430' Aa 356 367 100 117 361
    Medir-IntervaloGlifos 'Aa6 dentro de 200.002' Aa 372 382 100 117 376
)
$json=ConvertTo-Json -InputObject $datos -Compress -Depth 6
if ($Verificar) {
    $esperado=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'trazoCierre.json') -Encoding UTF8 -Raw
    if ($esperado.Trim() -cne $json) { throw 'Perfiles diferentes' }
    'OK trazoCierre'
} else { $json }
