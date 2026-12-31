# Android Build & Release

## Verified project configuration

- Android Gradle Plugin: 8.5.2
- Kotlin Android / Compose compiler plugin: 2.0.20
- Required JDK: 17
- Android compile SDK: 35
- Android Gradle version used by CI: 8.7
- Application module: `:app`
- Debug APK output: `app/build/outputs/apk/debug/app-debug.apk`

## Build locally

Install JDK 17, Android SDK Platform 35, and Gradle 8.7. From the repository root:

```bash
gradle wrapper --gradle-version 8.7 --distribution-type bin
./gradlew --version
./gradlew --no-daemon :app:assembleDebug
```

On Windows PowerShell, run `gradle.bat wrapper --gradle-version 8.7 --distribution-type bin`, then `.gradlew.bat --no-daemon :app:assembleDebug`.

The repository currently does not include the Gradle wrapper scripts or wrapper JAR. The CI workflow generates the wrapper on the runner before building; this avoids committing a binary wrapper JAR without validating its provenance.

## CI

The `Android CI` workflow runs on pushes to `main`, `fix/**`, and `feature/**`, pull requests targeting `main`, and manual dispatch. It generates a Gradle 8.7 wrapper, builds `:app:assembleDebug`, and uploads the APK as the `comalo-debug-apk` artifact for 14 days.

## Release signing

No release keystore or signing credentials are committed. A production-signed APK/AAB must be configured with protected GitHub Actions secrets and a separately managed keystore. Never commit keystore files, passwords, or signing keys.
