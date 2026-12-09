@echo off
chcp 65001 >nul
title Painel do site WB

REM =============================================================
REM  Painel do site WB Business Intelligence.
REM  De dois cliques neste arquivo para usar. Ele pode ser copiado
REM  para outra pasta (ex: Area de Trabalho): sempre abre o site WB.
REM  Se o projeto mudar de lugar, ajuste a linha PASTA abaixo.
REM =============================================================
set "PASTA=C:\Users\Power Bi\Pictures\SITE WB BI"
if exist "%~dp0package.json" set "PASTA=%~dp0"
cd /d "%PASTA%" || (
  echo  Pasta do site nao encontrada: %PASTA%
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo.
  echo  O Node.js nao esta instalado. Baixe em https://nodejs.org e tente de novo.
  pause
  exit /b 1
)

REM Atalho: "SITE.bat rodar", "SITE.bat testar", "SITE.bat publicar"
if not "%~1"=="" goto %~1

:menu
cls
echo.
echo  =============================================
echo     PAINEL DO SITE
echo     Pasta: %cd%
echo  =============================================
echo.
echo   [1]  Rodar o site no navegador
echo   [2]  Salvar e publicar alteracoes (GitHub + Vercel)
echo   [3]  Testar se o site compila sem erros
echo   [4]  Ver o que mudou desde o ultimo envio
echo   [5]  Abrir a pasta do projeto
echo   [6]  Sair
echo.
choice /c 123456 /n /m "  Escolha uma opcao (1 a 6): "
if errorlevel 6 exit /b 0
if errorlevel 5 goto abrir
if errorlevel 4 goto status
if errorlevel 3 goto testar
if errorlevel 2 goto publicar
if errorlevel 1 goto rodar
goto menu

:instalar
if not exist "node_modules" (
  echo.
  echo  Instalando dependencias pela primeira vez, aguarde...
  call npm install
  if errorlevel 1 (
    echo.
    echo  Erro ao instalar as dependencias.
    pause
    goto menu
  )
)
exit /b 0

:rodar
call :instalar
echo.
echo  Abrindo o site no navegador. Para parar, feche esta janela ou aperte Ctrl+C.
echo.
call npm run dev -- --open
pause
goto menu

:testar
call :instalar
echo.
call npm run build
if errorlevel 1 (
  echo.
  echo  [ERRO] O site tem erros e NAO deve ser publicado. Veja as mensagens acima.
) else (
  echo.
  echo  [OK] O site compila sem erros.
)
pause
goto menu

:status
echo.
git status --short
echo.
echo  Ultimos envios:
git log --oneline -5
echo.
pause
goto menu

:publicar
call :instalar
echo.
echo  1/3  Testando o site antes de publicar...
call npm run build >nul 2>nul
if errorlevel 1 (
  echo.
  echo  [ERRO] O site tem erros. Nada foi publicado.
  echo  Use a opcao 3 para ver o que esta errado.
  pause
  goto menu
)
echo       OK, sem erros.
echo.
git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo  2/3  Nenhuma alteracao nova para salvar.
) else (
  set "msg="
  set /p "msg=  2/3  Descreva a alteracao (ou Enter para 'Atualiza o site'): "
  call :commit
)
echo.
echo  3/3  Enviando para o GitHub...
git push
if errorlevel 1 (
  echo.
  echo  [ERRO] Nao foi possivel enviar. Verifique a internet ou o login no GitHub.
) else (
  echo.
  echo  [OK] Publicado! Se o projeto estiver ligado a Vercel, o site no ar
  echo       se atualiza sozinho em cerca de 1 minuto.
)
pause
goto menu

:commit
if "%msg%"=="" set "msg=Atualiza o site"
git commit -q -m "%msg%"
exit /b 0

:abrir
start "" explorer "%cd%"
goto menu
