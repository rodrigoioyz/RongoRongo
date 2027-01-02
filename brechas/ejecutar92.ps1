param(
 [Parameter(Mandatory=$true)][string]$Python,
 [Parameter(Mandatory=$true)][string]$Salida,
 [ValidateRange(1,32)][int]$Hilos=4
)
# PowerShell 7.7 (.NET 11) y Python 3.12 con NumPy 2.3.5, máquina little-endian.
# Usar una carpeta nueva. Los puntajes de verificación se crean en una copia auxiliar.
$ErrorActionPreference='Stop'
if (Test-Path -LiteralPath $Salida) {throw 'La ruta de salida ya existe. Use otra para no reemplazar resultados.'}
$raiz=(New-Item -ItemType Directory -Path $Salida).FullName
$dir=Join-Path $raiz 'brechas'
New-Item -ItemType Directory -Path $dir | Out-Null
$insumos=Join-Path $raiz 'experimentos'
New-Item -ItemType Directory -Path $insumos |Out-Null
Copy-Item -LiteralPath (Join-Path $PSScriptRoot '../experimentos/Viento_lluvia.js') -Destination $insumos
foreach($patron in '*92.py','*92.json','*92.tsv'){
 Get-ChildItem -Path (Join-Path $PSScriptRoot $patron) -File |Copy-Item -Destination $dir
}
function Invoke-RiuPython {
 & $Python @args
 if ($LASTEXITCODE -ne 0) {throw 'Falló la comprobación en Python.'}
}
Add-Type -Path (Join-Path $PSScriptRoot 'ajuste92.cs') -CompilerOptions '/optimize'
Invoke-RiuPython (Join-Path $dir 'corpus92.py') --verificar
foreach($ref in 'riu','fonck'){
 $caso=Join-Path $raiz $ref
 $control=Join-Path $raiz ('mezcla_'+$ref)
 Invoke-RiuPython (Join-Path $dir 'replica92.py') $ref $caso
 [AjusteRiu]::Procesar($caso,1000,$Hilos,0)
 Invoke-RiuPython (Join-Path $dir 'resumir92.py') $ref --origen $caso
 Invoke-RiuPython (Join-Path $dir 'mezcla92.py') $ref --preparar $control
 [AjusteRiu]::Procesar($control,1000,$Hilos,0)
 Invoke-RiuPython (Join-Path $dir 'mezcla92.py') $ref --resumir $control
 foreach($tabla in 'resumen','puntajes','mezcla'){
   $f=$tabla+'_'+$ref+'92.tsv'
   $previo=[IO.File]::ReadAllText((Join-Path $PSScriptRoot $f)).Replace([string][char]13,'')
   $actual=[IO.File]::ReadAllText((Join-Path $dir $f)).Replace([string][char]13,'')
   if ($previo -ne $actual){Write-Warning "Revisar diferencias numéricas en $f"}else{Write-Output "OK $f"}
 }
}
