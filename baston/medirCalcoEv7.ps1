# B219. pwsh -File baston/medirCalcoEv7.ps1 -Foto dibujoEv.png
param([Parameter(Mandatory=$true)][string]$Foto)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$huella=(Get-FileHash -LiteralPath $Foto -Algorithm SHA256).Hash.ToLowerInvariant()
$fotoOriginal=[System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Foto).Path)
try {
 if ($fotoOriginal.Width -ne 936 -or $fotoOriginal.Height -ne 298) {throw 'Se necesita la vista de 936 por 298 del calco de B219.'}
 $lugares=ConvertFrom-Json '[[9,741,229,14,28],[10,724,227,15,28],[11,704,227,14,28],[13,675,228,14,28],[19,559,227,16,29],[21,526,237,11,22],[23,493,229,14,27],[25,457,228,15,28],[27,429,228,17,28]]'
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
     $luz=255-([int]$pix.R+[int]$pix.G+[int]$pix.B)/3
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
