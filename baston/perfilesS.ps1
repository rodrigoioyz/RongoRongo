# B343. Entregar la copia de consulta de Barthel Sb (1000 x 273).
param([Parameter(Mandatory=$true)][string]$Imagen)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$ruta=(Resolve-Path -LiteralPath $Imagen).Path
$img=[Drawing.Bitmap]::FromFile($ruta)
try {
  if ($img.Width -ne 1000 -or $img.Height -ne 273){ throw 'Dimensiones distintas a las del registro' }
  $ventanas=foreach ($z in @(@('Sb7#14',249,264),@('Sb7#30',616,626))) {
    $id,$x0,$x1=$z
    $r=[byte[]]@(foreach ($y in 207..235) {
      foreach ($x in $x0..$x1) {
        $p=$img.GetPixel($x,$y)
        [Math]::Round(255-(255-$p.R)*$p.A/255)
      }
    })
    [ordered]@{id=$id;x=$x0;y=207;w=($x1-$x0+1);h=29;r=[Convert]::ToBase64String($r)}
  }
  [ordered]@{archivo=(Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash;ventanas=$ventanas} | ConvertTo-Json -Depth 5
} finally { $img.Dispose() }
