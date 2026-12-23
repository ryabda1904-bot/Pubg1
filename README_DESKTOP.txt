PUBG SECRET ROOM — Windows desktop app

WHAT IT DOES
The program opens PUBG SECRET ROOM in its own application window.
It does not require PyCharm after the EXE has been built.

BUILD ON WINDOWS
1. Install Python 3.11 or newer from https://www.python.org/downloads/.
   During installation, enable "Add Python to PATH".
2. Extract this project ZIP to a normal folder.
3. Double-click build_exe.bat and wait for the build to finish.
4. The finished file will be:
   dist\PUBG_SECRET_ROOM.exe
5. Run PUBG_SECRET_ROOM.exe. You can copy that EXE to another Windows PC.

PUBLISH ON GITHUB
1. Upload the project source files to your repository (including .github folder).
2. Open the repository's Actions tab and run the workflow named
   "Build Windows EXE" (or push a tag like v1.0.0).
3. Download the generated artifact from the completed workflow run, or attach
   the EXE from the workflow to a GitHub Release.

NOTES
- The EXE is for Windows 10/11, 64-bit.
- The first build needs an internet connection to install build tools.
- The app stores its SQLite database in %LOCALAPPDATA%\PUBG_SECRET_ROOM.
- GitHub Pages publishes the website, but cannot run a Windows EXE or Python.
- Windows SmartScreen may show a warning for an unsigned app downloaded online.
