# B515. Los originales se obtienen de los enlaces en mano386.md.
param([Parameter(Mandatory=$true)][string]$Aa, [Parameter(Mandatory=$true)][string]$Ab)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$esperado=@('51dfafaae896ad32aca3cef164b781cba69f9606fe842d316ab0b35ca908f65d',
            '035e03c97b1ae0e2ac513eda0353697a78bdc4feda20a8c5a129dd9883af2df2')
$recortes=[ordered]@{
 'Aa6_53'=@(542,102,11,14)
 'Aa6_66'=@(701,102,12,14)
 'Aa6_88'=@(911,101,9,13)
 'Aa8_8'=@(77,145,12,13)
 'Aa8_87'=@(860,141,12,13)
 'Ab1_32'=@(331,3,14,13)
}
function Get-PrimeraFilaDeTinta($imagen,$x,$y,$w,$h,$margen,$umbral){
 $desde=[math]::Floor(.75*$w)-$margen
 for($j=0; $j -lt $h; $j++){
  for($i=$desde; $i -lt $w; $i++){
   if($imagen.GetPixel(($x+$i),($y+$j)).R -lt $umbral){return $j}
  }
 }
 return -1
}
foreach($k in 0,1){
 $ruta=(Resolve-Path -LiteralPath (@($Aa,$Ab)[$k])).Path
 if((Get-FileHash -LiteralPath $ruta -Algorithm SHA256).Hash -ne $esperado[$k]){throw "Revisar la version del calco $ruta"}
 $imagen=[System.Drawing.Bitmap]::new($ruta)
 try{
  foreach($n in $recortes.Keys){
   if(!$n.StartsWith(@('Aa','Ab')[$k])){continue}
   $x,$y,$w,$h=$recortes[$n]
   foreach($margen in 0,1){
    $valores=foreach($u in 128,160,192){Get-PrimeraFilaDeTinta $imagen $x $y $w $h $margen $u}
    [pscustomobject]@{sitio=$n; extra=$margen; filas=($valores -join ',')}
   }
  }
 }finally{$imagen.Dispose()}
}
