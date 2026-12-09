Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; dotnet watch run"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"