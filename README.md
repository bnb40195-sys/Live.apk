# مباشر TV (Mubashir TV)

تطبيق لمشاهدة المباريات المباشرة والقنوات العربية والرياضية والوثائقية والدينية والإخبارية، مع دعم **العربية الفصحى والإنجليزية**، و**وضع الإنترنت الضعيف وبيانات الهاتف**، ومشغّل HLS مدمج مع مشغّل متعدد (2–5 شاشات)، ومتابعة الفرق والمنتخبات واللاعبين.

---

## متطلبات التشغيل والبناء

### 1. تطبيق الويب (React + Vite + TypeScript)
- Node.js 20 أو أحدث

```bash
npm install
npm run dev      # التشغيل على المنفذ 3000
npm run build    # بناء نسخة الإنتاج في dist/
npm run lint     # فحص TypeScript
```

### 2. إعداد حزمة تطوير البرامج لنظام أندرويد (Android SDK)
المشروع يحتوي على غلاف أندرويد حقيقي (`app/`) يضم حزمة الويب المبنية داخل `WebViewAssetLoader` (مع دعم البث المباشر بوضع ملء الشاشة وروابط `http://` و`https://` واللغة العربية RTL):

| الأداة | الإصدار |
|---|---|
| **JDK** | Temurin Java **17** |
| **Gradle** | **9.3.1** |
| **Android Gradle Plugin (AGP)** | **9.1.1** (في `gradle/libs.versions.toml`) |
| **compileSdk** | **36** |
| **targetSdk** | **35** |
| **minSdk** | **24** (Android 7.0+) |
| **Build-Tools** | **36.0.0** |

> **ملاحظة:** في AGP 9.1.1 دعم لغة Kotlin مدمج تلقائيًا داخل الملحق، لذلك لا يحتاج المشروع إلى إضافة `org.jetbrains.kotlin.android`، ويتم إعداد Android SDK عبر `android-actions/setup-android@v4` مع إنشاء `local.properties` تلقائيًا أثناء البناء.

---

## بناء ملف APK محليًا

```bash
# 1. بناء تطبيق الويب ونسخه إلى أصول أندرويد
npm install
npm run build -- --base=./
rm -rf app/src/main/assets/www
mkdir -p app/src/main/assets/www
cp -r dist/. app/src/main/assets/www/

# 2. إنشاء مفتاح Debug مؤقت (عند الحاجة)
keytool -genkeypair -v -keystore ./debug.keystore \
  -storepass android -alias androiddebugkey -keypass android \
  -dname "CN=Android Debug,O=Android,C=US" \
  -keyalg RSA -keysize 2048 -validity 10000

# 3. بناء ملف Debug APK
gradle :app:assembleDebug --stacktrace --no-daemon
```

يُنتَج ملف APK في المسار:
```text
app/build/outputs/apk/debug/app-debug.apk
```

---

## البناء التلقائي والتنزيل عبر GitHub Actions وGitHub Releases

### 1. بناء نسخة الاختبار (`build-apk.yml`)
- الملف: `.github/workflows/build-apk.yml`
- يعمل تلقائيًا عند كل `push` إلى فرع `main`، ويمكن تشغيله يدويًا عبر `workflow_dispatch`.
- يتحقق من `agp = "9.1.1"` في `gradle/libs.versions.toml` ويفحص Java 17 ويُعدّ Gradle `9.3.1` وAndroid SDK `36` (`build-tools;36.0.0`).
- ينشئ `./debug.keystore` مؤقتًا (ويحذفه بعد الانتهاء ولا يرفعه أبدًا).
- ينفّذ `gradle :app:assembleDebug --stacktrace --no-daemon`.
- يرفع فقط ملف `app/build/outputs/apk/debug/app-debug.apk` كعنصر **`app-debug-apk`** وينشره مباشرةً في **GitHub Releases** تحت الوسم `latest-debug`.

### 2. بناء نسخة الإصدار (`release-apk.yml`)
- الملف: `.github/workflows/release-apk.yml`
- يعمل عند دفع وسم إصدار مثل `v1.0.0` أو يدويًا عبر `workflow_dispatch`.
- يوقّع ملف Release APK تلقائيًا إذا كانت المتغيرات السرية التالية مضافة في إعدادات المستودع (وإلا ينتج نسخة غير موقّعة):
  - `ANDROID_KEYSTORE_BASE64`
  - `ANDROID_KEYSTORE_PASSWORD`
  - `ANDROID_KEY_ALIAS`
  - `ANDROID_KEY_PASSWORD`
- يرفع ملف Release APK كعنصر **`app-release-apk`** وينشره مباشرةً في **GitHub Releases** (تحت وسم الإصدار مثل `v1.0.0` أو `release-latest`).

---

## بنية المشروع

```text
.
├── .github/workflows/
│   ├── build-apk.yml        # بناء ورفع ونشر app-debug-apk
│   └── release-apk.yml      # بناء ورفع ونشر app-release-apk
├── gradle/
│   └── libs.versions.toml   # AGP 9.1.1 وإصدارات AndroidX
├── app/
│   ├── build.gradle.kts
│   ├── proguard-rules.pro
│   └── src/main/
│       ├── AndroidManifest.xml
│       ├── java/com/mubashir/tv/MainActivity.kt
│       └── res/
├── build.gradle.kts
├── settings.gradle.kts
├── gradle.properties
└── src/                     # تطبيق الويب (React + Vite + TypeScript)
```
