param([Parameter(Mandatory)][string]$Calco,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$datos=Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'mismaLineaI.json') | ConvertFrom-Json
if((Get-FileHash -LiteralPath $Calco).Hash -ne $datos.sha256Calco){throw 'Revisar Barthel_I.png'}
if(Test-Path -LiteralPath $Destino){throw 'Escoger una salida nueva'}
$src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Calco).Path)
try{
 $bandas=foreach($p in $datos.medidas){
   $fin=$p.D-2
   $filas=foreach($j in 4..13){
     $muestras=foreach($i in 2..$fin){$src.GetPixel(($p.x+$i),($p.y+$j)).R}
     [Convert]::ToHexString([byte[]]$muestras)
   }
   [ordered]@{I=$p.I;G=$p.G;fin=$fin;filas=$filas}
 }
 $bandas | ConvertTo-Json -Depth 4 -Compress | Set-Content -Encoding utf8NoBOM $Destino
}finally{$src.Dispose()}
