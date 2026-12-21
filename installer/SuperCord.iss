; SuperCord Windows Installer (Inno Setup 6)
; Zero-trace Patcher / Uninstaller with Client Auto-Detection (GPL-3.0):
;   1. Con Vencord oficial (descarga y borra VencordInstaller temporal -> añade SuperCord)
;   2. Con Equicord (Equicord + SuperCord)
;   3. Solo añadir SuperCord (conserva tu Vencord / Equicord / DiscordP2P actual sin sustituirlo)
;   4. Desinstalar SuperCord por completo (restaura Discord y elimina todo rastro)

#define MyAppName "SuperCord"
#ifndef MyAppVersion
  #define MyAppVersion "0.1.1"
#endif
#define MyAppPublisher "SavinCord"
#define MyAppURL "https://github.com/MVP-Savyn/SuperCord"

[Setup]
AppId={{C7E19A4B-2D6F-4E3A-9C1B-84F02E61D9A5}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} {#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
DefaultDirName={localappdata}\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
DisableDirPage=yes
CreateUninstallRegKey=no
Uninstallable=no
PrivilegesRequired=lowest
OutputDir=..\release-out
OutputBaseFilename=SuperCord-Installer
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
CloseApplications=no
RestartIfNeededByRun=no
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
#ifdef UseSignTool
SignTool=supercord
#endif

[Languages]
Name: "spanish"; MessagesFile: "compiler:Languages\Spanish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Messages]
spanish.WelcomeLabel1=Bienvenido al instalador de SuperCord {#MyAppVersion}
spanish.WelcomeLabel2=Sección nativa «SuperCord» dentro de la pestaña Plugins de Vencord/Equicord, con descubrimiento automático desde GitHub, instalación bajo demanda y actualizaciones en 1 clic.%n%nNo deja rastro en Aplicaciones de Windows. Puedes elegir:%n1. Parchear con Vencord oficial + SuperCord%n2. Parchear con Equicord + SuperCord%n3. Solo añadir SuperCord (conserva tu Vencord/Equicord actual)%n%nSi ya tienes SuperCord instalado, podrás actualizarlo, repararlo o desinstalarlo por completo.
spanish.SelectComponentsLabel2=Elige qué acción realizar con SuperCord (modo preseleccionado según tu sistema):
english.WelcomeLabel1=Welcome to SuperCord {#MyAppVersion} Setup
english.WelcomeLabel2=Native "SuperCord" section inside Vencord/Equicord's Plugins tab, with automatic GitHub topic discovery, on-demand installs, and 1-click updates.%n%nLeaves zero trace in Windows Apps & Features. Choose an action:%n1. Patch with official Vencord + SuperCord%n2. Patch with Equicord + SuperCord%n3. Add SuperCord only (keeps your existing Vencord/Equicord intact)%n%nIf SuperCord is already installed, you can update, repair, or completely uninstall it.
english.SelectComponentsLabel2=Choose an action for SuperCord (auto-selected based on your system):

[Types]
Name: "vencord"; Description: "1. Con Vencord oficial (descarga VencordInstaller temporal + añade SuperCord)"
Name: "equicord"; Description: "2. Con Equicord (instala/parchea Equicord + SuperCord)"
Name: "existing"; Description: "3. Solo añadir SuperCord (conserva tu Vencord/Equicord actual)"

[Components]
Name: "discordpatch"; Description: "Modo de instalación en Discord (elige 1)"; Types: vencord equicord existing
Name: "discordpatch\vencord"; Description: "Parchear Discord con Vencord oficial + SuperCord"; Types: vencord; Flags: exclusive
Name: "discordpatch\equicord"; Description: "Parchear Discord con Equicord + SuperCord"; Types: equicord; Flags: exclusive
Name: "discordpatch\existing"; Description: "Solo añadir SuperCord (conserva tu Vencord/Equicord actual)"; Types: existing; Flags: exclusive

[Files]
Source: "..\package.json"; DestDir: "{app}"; Components: discordpatch\vencord discordpatch\equicord discordpatch\existing; Check: not IsUninstallSelected; Flags: ignoreversion
Source: "..\supercord-loader.js"; DestDir: "{app}"; Components: discordpatch\vencord discordpatch\equicord discordpatch\existing; Check: not IsUninstallSelected; Flags: ignoreversion
Source: "..\manager\*"; DestDir: "{app}\manager"; Components: discordpatch\vencord discordpatch\equicord discordpatch\existing; Check: not IsUninstallSelected; Flags: ignoreversion recursesubdirs
Source: "windows\install-supercord.ps1"; DestDir: "{tmp}"; Flags: ignoreversion deleteafterinstall

[Run]
Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{tmp}\install-supercord.ps1"" -SourceDir ""{app}"" -Mode vencord -LogFile ""{localappdata}\SuperCord\install.log"""; Components: discordpatch\vencord; Check: not IsUninstallSelected; StatusMsg: "Descargando VencordInstaller oficial y configurando SuperCord..."; Flags: runhidden waituntilterminated
Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{tmp}\install-supercord.ps1"" -SourceDir ""{app}"" -Mode equicord -LogFile ""{localappdata}\SuperCord\install.log"""; Components: discordpatch\equicord; Check: not IsUninstallSelected; StatusMsg: "Instalando Equicord + SuperCord en Discord..."; Flags: runhidden waituntilterminated
Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{tmp}\install-supercord.ps1"" -SourceDir ""{app}"" -Mode existing -LogFile ""{localappdata}\SuperCord\install.log"""; Components: discordpatch\existing; Check: not IsUninstallSelected; StatusMsg: "Añadiendo SuperCord sin sustituir tu cliente..."; Flags: runhidden waituntilterminated
Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{tmp}\install-supercord.ps1"" -Uninstall -LogFile ""{localappdata}\SuperCord\install.log"""; Check: IsUninstallSelected; StatusMsg: "Desinstalando SuperCord y limpiando todo rastro..."; Flags: runhidden waituntilterminated

Filename: "powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -File ""{tmp}\install-supercord.ps1"" -SourceDir ""{app}"" -Mode auto -SkipClientDownload -RestartDiscord -LogFile ""{localappdata}\SuperCord\install.log"""; Check: not IsUninstallSelected; Description: "Reiniciar Discord ahora para activar SuperCord"; Flags: postinstall runhidden nowait
Filename: "notepad.exe"; Parameters: """{localappdata}\SuperCord\install.log"""; Check: not IsUninstallSelected; Description: "Abrir registro de diagnóstico (install.log)"; Flags: postinstall nowait unchecked skipifsilent

[Code]
var
  HasVencord: Boolean;
  HasEquicord: Boolean;
  HasDiscordP2P: Boolean;
  HasLegacyCinemaCord: Boolean;
  SuperCordInstalled: Boolean;
  MaintenancePage: TInputOptionWizardPage;
  DetectedLabel: TNewStaticText;

function IsUninstallSelected: Boolean;
begin
  Result := SuperCordInstalled and (MaintenancePage <> nil) and (MaintenancePage.SelectedValueIndex = 1);
end;

function ReadTrimmedFile(const Path: String): String;
var
  Raw: AnsiString;
begin
  Result := '';
  if FileExists(Path) and LoadStringFromFile(Path, Raw) then
    Result := Lowercase(Trim(String(Raw)));
end;

procedure DetectInstalledClients;
var
  P2PMode: String;
begin
  HasVencord :=
    FileExists(ExpandConstant('{userappdata}\Vencord\vencord.asar')) or
    FileExists(ExpandConstant('{userappdata}\Vencord\desktop.asar')) or
    FileExists(ExpandConstant('{userappdata}\Vencord\dist\patcher.js')) or
    FileExists(ExpandConstant('{userappdata}\Vencord\dist\desktop\patcher.js'));

  HasEquicord :=
    FileExists(ExpandConstant('{userappdata}\Equicord\equicord.asar')) or
    FileExists(ExpandConstant('{userappdata}\Equicord\desktop.asar')) or
    FileExists(ExpandConstant('{userappdata}\Equicord\dist\desktop\patcher.js')) or
    FileExists(ExpandConstant('{userappdata}\Equicord\dist\patcher.js'));

  HasDiscordP2P :=
    FileExists(ExpandConstant('{localappdata}\DiscordP2P\bundles\addon-dist\chain-loader.js'));

  HasLegacyCinemaCord :=
    FileExists(ExpandConstant('{localappdata}\CinemaCord\addon-dist\addon-native.cjs')) and
    FileExists(ExpandConstant('{localappdata}\CinemaCord\addon-dist\addon-renderer.js'));

  if HasDiscordP2P then
  begin
    P2PMode := ReadTrimmedFile(ExpandConstant('{localappdata}\DiscordP2P\active-mode.txt'));
    if (P2PMode = 'equicord') and FileExists(ExpandConstant('{localappdata}\DiscordP2P\bundles\equicord-dist\patcher.js')) then
      HasEquicord := True
    else if (P2PMode = 'vencord') and FileExists(ExpandConstant('{localappdata}\DiscordP2P\bundles\vencord-dist\patcher.js')) then
      HasVencord := True;
  end;
end;

function BuildDetectionSummary: String;
var
  Found: String;
  IsEs: Boolean;
begin
  IsEs := (ActiveLanguage = 'spanish');
  Found := '';
  if HasEquicord then
    Found := 'Equicord';
  if HasVencord then
  begin
    if Found <> '' then Found := Found + ' + Vencord' else Found := 'Vencord';
  end;

  if HasEquicord or HasVencord or HasDiscordP2P then
  begin
    if Found = '' then
    begin
      if IsEs then Found := 'mod existente' else Found := 'existing mod';
    end;
    if IsEs then
      Result := 'Detectado: ' + Found + '  ->  Se preseleccionó "Solo añadir SuperCord".'
    else
      Result := 'Detected: ' + Found + '  ->  Pre-selected "Add SuperCord only".';
  end
  else
  begin
    if IsEs then
      Result := 'No se detectó Vencord ni Equicord  ->  Se preseleccionó "Con Vencord oficial".'
    else
      Result := 'Vencord / Equicord not detected  ->  Pre-selected "With official Vencord".';
  end;
end;

procedure InitializeWizard;
var
  TargetIdx, I: Integer;
  Cap, Badge: String;
  MaintTitle, MaintSub, MaintDesc, OptUpdate, OptUninstall: String;
begin
  SuperCordInstalled := FileExists(ExpandConstant('{localappdata}\SuperCord\supercord-loader.js'));
  DetectInstalledClients;

  if ActiveLanguage = 'spanish' then
  begin
    MaintTitle := 'SuperCord ya está instalado';
    MaintSub := 'Elige qué deseas hacer con tu instalación actual de SuperCord';
    MaintDesc := 'Se detectó una instalación existente en %LOCALAPPDATA%\SuperCord. Selecciona una opción:';
    OptUpdate := 'Actualizar o reparar SuperCord (incluye re-encadenado tras updates de Discord)';
    OptUninstall := 'Desinstalar SuperCord por completo (restaura Discord y borra todo)';
  end
  else
  begin
    MaintTitle := 'SuperCord is already installed';
    MaintSub := 'Choose what you want to do with your current SuperCord installation';
    MaintDesc := 'An existing installation was detected at %LOCALAPPDATA%\SuperCord. Select an option:';
    OptUpdate := 'Update or repair SuperCord (re-chains after Discord updates)';
    OptUninstall := 'Completely uninstall SuperCord (restores Discord and removes all files)';
  end;

  MaintenancePage := CreateInputOptionPage(wpWelcome, MaintTitle, MaintSub, MaintDesc, True, False);
  MaintenancePage.Add(OptUpdate);
  MaintenancePage.Add(OptUninstall);
  MaintenancePage.SelectedValueIndex := 0;

  if ActiveLanguage = 'spanish' then
    Badge := ' [Detectado]'
  else
    Badge := ' [Detected]';

  DetectedLabel := TNewStaticText.Create(WizardForm);
  DetectedLabel.Parent := WizardForm.SelectComponentsPage;
  DetectedLabel.Left := WizardForm.TypesCombo.Left;
  DetectedLabel.Top := WizardForm.TypesCombo.Top;
  DetectedLabel.Width := WizardForm.TypesCombo.Width;
  DetectedLabel.WordWrap := True;
  DetectedLabel.AutoSize := True;
  DetectedLabel.Font.Style := [fsBold];
  if HasEquicord or HasVencord or HasDiscordP2P then
    DetectedLabel.Font.Color := $002A7B1B
  else
    DetectedLabel.Font.Color := $00995500;
  DetectedLabel.Caption := BuildDetectionSummary;

  WizardForm.TypesCombo.Top := WizardForm.TypesCombo.Top + ScaleY(36);
  WizardForm.ComponentsList.Top := WizardForm.ComponentsList.Top + ScaleY(36);
  WizardForm.ComponentsList.Height := WizardForm.ComponentsList.Height - ScaleY(36);

  if HasEquicord or HasVencord or HasDiscordP2P then
    TargetIdx := 2
  else
    TargetIdx := 0;

  if WizardForm.TypesCombo.Items.Count > TargetIdx then
  begin
    WizardForm.TypesCombo.ItemIndex := TargetIdx;
    if WizardForm.TypesCombo.OnChange <> nil then
      WizardForm.TypesCombo.OnChange(WizardForm.TypesCombo);
  end;

  for I := 0 to WizardForm.ComponentsList.Items.Count - 1 do
  begin
    Cap := WizardForm.ComponentsList.ItemCaption[I];
    if HasVencord and (Pos('Vencord oficial +', Cap) > 0) then
      WizardForm.ComponentsList.ItemCaption[I] := Cap + Badge
    else if HasEquicord and (Pos('Equicord +', Cap) > 0) then
      WizardForm.ComponentsList.ItemCaption[I] := Cap + Badge
    else if (HasVencord or HasEquicord or HasDiscordP2P) and (Pos('Solo añadir', Cap) > 0) then
    begin
      if ActiveLanguage = 'spanish' then
        WizardForm.ComponentsList.ItemCaption[I] := Cap + ' [Recomendado]'
      else
        WizardForm.ComponentsList.ItemCaption[I] := Cap + ' [Recommended]';
    end;
  end;
end;

function ShouldSkipPage(PageID: Integer): Boolean;
begin
  Result := False;
  if (MaintenancePage <> nil) and (PageID = MaintenancePage.ID) then
  begin
    Result := not SuperCordInstalled;
    Exit;
  end;
  if IsUninstallSelected and (PageID = wpSelectComponents) then
  begin
    Result := True;
    Exit;
  end;
end;

function NextButtonClick(CurPageID: Integer): Boolean;
var
  HasSelection: Boolean;
  Msg: String;
begin
  Result := True;
  if CurPageID = wpSelectComponents then
  begin
    HasSelection := WizardIsComponentSelected('discordpatch\vencord')
                 or WizardIsComponentSelected('discordpatch\equicord')
                 or WizardIsComponentSelected('discordpatch\existing');

    if not HasSelection then
    begin
      if ActiveLanguage = 'spanish' then
        MsgBox('Debes seleccionar un modo de instalación para continuar.', mbInformation, MB_OK)
      else
        MsgBox('You must select an installation mode to continue.', mbInformation, MB_OK);
      Result := False;
      Exit;
    end;

    if WizardIsComponentSelected('discordpatch\existing') and (not HasVencord) and (not HasEquicord) and (not HasDiscordP2P) then
    begin
      if ActiveLanguage = 'spanish' then
        Msg := 'No se detectó Vencord ni Equicord instalado en este equipo.' + #13#10 + #13#10 +
               'Si continúas con "Solo añadir SuperCord", necesitas tener uno previamente instalado.' + #13#10 +
               '¿Quieres continuar igualmente? (Pulsa No para elegir Vencord o Equicord)'
      else
        Msg := 'Neither Vencord nor Equicord was detected on this PC.' + #13#10 + #13#10 +
               'To use "Add SuperCord only", an existing mod must already be installed.' + #13#10 +
               'Continue anyway? (Click No to choose Vencord or Equicord)';

      if MsgBox(Msg, mbConfirmation, MB_YESNO) <> IDYES then
        Result := False;
    end;
  end;
end;
