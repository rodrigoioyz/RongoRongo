param([Parameter(Mandatory)][string]$CalcoB,[Parameter(Mandatory)][string]$CalcoS,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if(Test-Path -LiteralPath $Destino){throw 'Escoger un destino nuevo'}
function RecortarLinea($archivo,$sha,$x,$y,$w,$izq,$arriba){
 if((Get-FileHash -LiteralPath $archivo).Hash -ne $sha){throw "Revisar $archivo"}
 $src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $archivo).Path)
 try{$g.DrawImage($src,[Drawing.Rectangle]::new($izq,$arriba,($w*9),270),$x,$y,$w,30,[Drawing.GraphicsUnit]::Pixel)}
 finally{$src.Dispose()}
}
$out=[Drawing.Bitmap]::new(1140,965)
$g=[Drawing.Graphics]::FromImage($out)
$g.Clear([Drawing.Color]::White)
$g.TextRenderingHint='AntiAliasGridFit'
$g.InterpolationMode='NearestNeighbor'
$g.PixelOffsetMode='Half'
function RotularPanel([string]$t,[int]$x,[int]$y,[int]$size,[string]$color,[string]$peso='Regular'){
 $f=[Drawing.Font]::new('Segoe UI',$size,[Drawing.FontStyle]$peso,[Drawing.GraphicsUnit]::Pixel)
 $br=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml($color))
 $g.DrawString($t,$f,$br,$x,$y)
 $br.Dispose()
 $f.Dispose()
}
$ink='#132D43'
$gris='#506577'
$azul='#006B79'
$ocre='#AE4C16'
function MarcarGrupo($x,$y,$w,$etiqueta,$color){
 $pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),4)
 $g.DrawLine($pen,$x,$y,($x+$w),$y)
 $pen.Dispose()
 RotularPanel $etiqueta $x ($y+6) 23 $color Bold
}
RotularPanel 'Dos versiones de una secuencia' 43 20 37 $ink Bold
RotularPanel 'El catálogo distingue las primeras manos y conserva 306s.003 en ambas líneas.' 44 77 24 $gris
RotularPanel 'Bv4     Aruku Kurenga' 43 148 27 $ink Bold
RecortarLinea $CalcoB '099707E9699C9FB39EEE9BC03412EB681EBD77BE92005E4E366E281EAD9FB752' 330 120 115 45 200
MarcarGrupo 98 473 77 '060' $gris
MarcarGrupo 184 473 261 '574s.003' $azul
MarcarGrupo 453 473 198 '204s' $ocre
MarcarGrupo 659 473 75 'V054' $ocre
MarcarGrupo 744 473 271 '306s.003' $ink
RotularPanel 'Sa5     Gran Washington' 43 554 27 $ink Bold
RecortarLinea $CalcoS 'D6F71143E8DBFDF9E2899F3BF432F2E019943FED7B61C96E9FF51C6A02518311' 620 135 85 66 604
MarcarGrupo 98 870 77 '060' $gris
MarcarGrupo 184 870 276 '576s.003' $azul
MarcarGrupo 474 870 286 '306s.003' $ink
RotularPanel 'Calcos de T. S. Barthel (1958)   ·   Copias de consulta ampliadas 9 veces   ·   Escalas de origen distintas' 43 928 19 $gris
$out.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$out.Dispose()
