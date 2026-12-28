# B217. pwsh -File baston/medirEv7.ps1 -Foto keur.jpg
param([Parameter(Mandatory=$true)][string]$Foto)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$huella=(Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash.ToLowerInvariant()
$fotoOriginal=[System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
 if ($fotoOriginal.Width -ne 1000 -or $fotoOriginal.Height -ne 358) {throw 'Se necesita la vista de 1000 por 358 de B216.'}
 $lugares=ConvertFrom-Json '[[9,771,86,20,36],[10,755,83,19,35],[11,736,81,19,36],[13,705,80,20,38],[19,581,76,21,35],[21,552,80,15,29],[23,516,71,22,38],[25,480,67,21,39],[27,447,67,21,39]]'
 $filas=foreach ($borde in 0,1,-1){
  foreach($p in $lugares){
   $g,$x,$y,$w,$h=$p
   $x-=$borde
   $y-=$borde
   $w+=2*$borde
   $h+=2*$borde
   $n=[int[]]::new(112)
   $grillas=@{}
   foreach($u in 100,130,160){$grillas[$u]=[int[]]::new(112)}
   for($i=0;$i -lt $w;$i++){
    for($j=0;$j -lt $h;$j++){
     $pix=$fotoOriginal.GetPixel(($x+$i),($y+$j))
     $luz=([int]$pix.R+[int]$pix.G+[int]$pix.B)/3
     $k=[int]([Math]::Floor(($i+0.5)*8/$w)+8*[Math]::Floor(($j+0.5)*14/$h))
     $n[$k]++
     foreach($u in 100,130,160){if($luz -ge $u){$grillas[$u][$k]++}}
    }
   }
   [ordered]@{g=$g;borde=$borde;x=$x;y=$y;w=$w;h=$h;n=$n;a=$grillas[100];b=$grillas[130];c=$grillas[160]}
  }
 }
 [ordered]@{huella=$huella;medidas=$filas}|ConvertTo-Json -Depth 7 -Compress
}finally{$fotoOriginal.Dispose()}
