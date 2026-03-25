@echo off
set CONTAINER=portfolio-postgres
set POSTGRES_PASSWORD=postgres
set POSTGRES_DB=portfolio_db
set POSTGRES_PORT=5432

echo Checking Docker daemon...
docker info >nul 2>&1
if errorlevel 1 (
  echo Docker daemon is not running. Please start Docker Desktop and run this script again.
  exit /b 1
)

for /f %%i in ('docker ps -a --filter "name=%CONTAINER%" --format "{{.Names}}"') do set FOUND=%%i

if "%FOUND%"=="%CONTAINER%" (
  echo Container exists. Starting...
  docker start %CONTAINER% >nul
) else (
  echo Creating PostgreSQL container...
  docker run --name %CONTAINER% -e POSTGRES_PASSWORD=%POSTGRES_PASSWORD% -e POSTGRES_DB=%POSTGRES_DB% -p %POSTGRES_PORT%:5432 -d postgres:16
)

echo Waiting for PostgreSQL to accept connections...
ping 127.0.0.1 -n 6 >nul

docker exec %CONTAINER% psql -U postgres -d %POSTGRES_DB% -c "SELECT 1;" >nul 2>&1
if errorlevel 1 (
  echo PostgreSQL is not ready yet. Wait a bit and run again.
  exit /b 1
)

echo PostgreSQL is ready on localhost:%POSTGRES_PORT%
