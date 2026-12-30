param([Parameter(Mandatory)][string]$Calco,[Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$datos=Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'mismaLineaI.json') | ConvertFrom-Json
if((Get-FileHash -LiteralPath $Calco).Hash -ne $datos.sha256Calco){throw 'Revisar Barthel_I.png'}
if(Test-Path -LiteralPath $Destino){throw 'Usar un destino nuevo'}
$src=[Drawing.Bitmap]::new((Resolve-Path -LiteralPath $Calco).Path)
$out=[Drawing.Bitmap]::new(1100,611)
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
RotularPanel 'Bastón de Santiago   /   línea I4' 38 15 32 $ink Bold
RotularPanel 'Distancias horizontales en píxeles del calco de Barthel (1958)' 39 60 22 $gris
$orden=0
foreach($p in ($datos.medidas | Where-Object {$_.I -eq 4})){
 $a=44+530*$orden
 $w=44
 $y=195
 $k=10
 $x0=$p.x-14
 $x=$a+145
 $v=$x+$k*$p.D
 $t=$x+$k*$p.alcance
 $g.DrawImage($src,[Drawing.Rectangle]::new($a,$y,440,340),$x0,139,$w,34,[Drawing.GraphicsUnit]::Pixel)
 RotularPanel ("G"+$p.G+"    ·    "+$p.c) $a 105 26 $ink Bold
 RotularPanel ($p.alcance.ToString()+' px') ($x+47) 138 22 $azul Bold
 RotularPanel ($p.separacion.ToString()+' px') ($t+6) 138 22 $ocre Bold
 foreach($z in @(@($x,$t,$azul),@($t,$v,$ocre))){
   $u,$r,$color=$z
   $pen=[Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml($color),3)
   $g.DrawLine($pen,$u,179,$r,179)
   foreach($j in @($u,$r)){$g.DrawLine($pen,$j,174,$j,186)}
   $pen.Width=2
   $pen.DashStyle='Dash'
   foreach($j in @($u,$r)){$g.DrawLine($pen,$j,188,$j,309)}
   $pen.Dispose()
 }
 $orden++
}
RotularPanel 'Eje de la cabeza a la punta de la mano' 40 552 22 $azul Bold
RotularPanel 'Punta de la mano al signo siguiente' 572 552 22 $ocre Bold
$out.Save([IO.Path]::GetFullPath($Destino,(Get-Location).Path),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$out.Dispose()
$src.Dispose()
