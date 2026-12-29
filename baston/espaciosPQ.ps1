# B361. Las copias de consulta de Barthel Pr y Qr tienen 1000 px de ancho.
param(
  [Parameter(Mandatory=$true)][string]$Pr,
  [Parameter(Mandatory=$true)][string]$Qr
)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing

# Coordenadas inclusivas, origen cero arriba a la izquierda.
# Se conserva el mínimo rojo original de cada columna, sin umbral ni escalado.
function Get-ProyeccionCalco {
  param($Ruta,$Id,$Alto,$X0,$X1,$Y0,$Y1,$Huella)
  $archivo=(Resolve-Path -LiteralPath $Ruta).Path
  $sha=(Get-FileHash -LiteralPath $archivo -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($sha -ne $Huella) { throw "La copia de $Id no corresponde a la medida en B361." }
  $img=[System.Drawing.Bitmap]::FromFile($archivo)
  try {
    if ($img.Width -ne 1000 -or $img.Height -ne $Alto) { throw "Dimensiones incorrectas en $Id." }
    $minimos=foreach ($x in $X0..$X1) {
      $menor=255
      for ($y=$Y0; $y -le $Y1; $y++) {
        $r=[int]$img.GetPixel($x,$y).R
        if ($r -lt $menor) { $menor=$r }
      }
      $menor
    }
    [ordered]@{
      id=$Id
      sha256=$sha
      dimensiones=@($img.Width,$img.Height)
      x=@($X0,$X1)
      y=@($Y0,$Y1)
      minR=$minimos
    }
  } finally { $img.Dispose() }
}
$calcos=@(
  Get-ProyeccionCalco $Pr 'Pr5' 262 423 584 96 117 'b55050278a3e221afe0ff1a22c091b292ec44bec29e14dd7d0c3a4a0aeadb020'
  Get-ProyeccionCalco $Qr 'Qr5' 301 710 884 138 165 '928ebd5218acde7e8ea0a7ff3dac08093e086601a40e06dd7d600e0bbd107701'
)
[ordered]@{calcos=$calcos} | ConvertTo-Json -Depth 6 -Compress
