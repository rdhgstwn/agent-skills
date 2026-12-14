# Stack Adapter: Flutter 3.x + Dart 3 (Riverpod Default & BLoC/Cubit)

Baca referensi ini saat proyek menggunakan **Flutter 3.x + Dart 3** (Android & iOS).

---

## 1. Pilihan Paket Terkurasi (Minimalis, Stabil, Non-Bloat)

Pasang hanya paket yang memang dipakai oleh fitur proyek (jangan menginstal paket API/DB jika proyek masih offline sederhana):

| Kebutuhan | Paket Rekomendasi | Catatan |
|---|---|---|
| **State Management (Default)** | `flutter_riverpod` *(+ `riverpod_annotation` & `riverpod_generator` bila proyek menengah/besar)* | Compile-safe, ringkas, mudah di-mock di unit test |
| **State Management (Alternatif)** | `flutter_bloc` + `equatable` (atau `freezed`) | Ideal untuk tim besar atau alur event kompleks yang ketat |
| **Navigasi** | `go_router` | Mendukung deep link, auth redirect guard, & shell route (BottomNav / NavigationRail) |
| **Networking (API)** | `dio` | Mendukung interceptor auth/retry, timeout, cancel token |
| **Secure Storage** | `flutter_secure_storage` | Keystore (Android) & Keychain (iOS) untuk token Sanctum |
| **Local DB (Terstruktur)** | `drift` + `drift_flutter` | SQLite type-safe & reaktif (Stream), sangat kuat untuk offline LMS/kuis |
| **Preferensi Ringan** | `shared_preferences` | Khusus tema, bahasa, flag UI (bukan rahasia) |
| **Testing** | `flutter_test` (bawaan) + `mocktail` | Unit test domain, Notifier/Bloc test (`bloc_test`), Widget test |
| **Linting** | `flutter_lints` atau `very_good_analysis` | Zero-warning policy di CI & lokal |
| **Material UI (Flutter 3.47+)** | `material_ui` | Di Flutter 3.47+/3.50+, gunakan `package:material_ui/material_ui.dart` alih-alih `package:flutter/material.dart` yang deprecated |

---

## 2. Pola State Management: Riverpod (Default) vs BLoC/Cubit

### A. Default — Riverpod (`Notifier` / `AsyncNotifier`)
Cocok untuk sebagian besar proyek (solo dev hingga aplikasi bisnis/LMS skala menengah–besar):

```dart
// features/quiz/presentation/quiz_controller.dart
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../domain/quiz_entities.dart';
import '../domain/quiz_scorer.dart';

class QuizState {
  const QuizState({
    required this.questions,
    this.currentIndex = 0,
    this.selectedAnswers = const {},
  });

  final List<QuizQuestion> questions;
  final int currentIndex;
  final Map<String, String> selectedAnswers; // questionId -> optionId

  bool get isComplete => selectedAnswers.length == questions.length;

  QuizState copyWith({
    int? currentIndex,
    Map<String, String>? selectedAnswers,
  }) =>
      QuizState(
        questions: questions,
        currentIndex: currentIndex ?? this.currentIndex,
        selectedAnswers: selectedAnswers ?? this.selectedAnswers,
      );
}

class QuizController extends Notifier<QuizState> {
  @override
  QuizState build() {
    final questions = ref.watch(quizRepositoryProvider).getQuestions();
    return QuizState(questions: questions);
  }

  void selectAnswer(String questionId, String optionId) {
    state = state.copyWith(
      selectedAnswers: {...state.selectedAnswers, questionId: optionId},
    );
  }

  QuizResult submit() => QuizScorer.evaluate(
        questions: state.questions,
        selectedAnswers: state.selectedAnswers,
      );
}

final quizControllerProvider =
    NotifierProvider<QuizController, QuizState>(QuizController.new);
```

- Gunakan `ref.watch` di dalam `build()` untuk membaca state reaktif (gunakan `.select(...)` agar widget hanya rebuild saat field tertentu berubah).
- Gunakan `ref.read` **hanya** di dalam callback aksi (`onPressed`, `onChanged`).
- Untuk operasi async (API/DB), gunakan `AsyncNotifier` dan render UI dengan `asyncValue.when(data:, loading:, error:)`.

### B. Alternatif — BLoC / Cubit (`flutter_bloc`)
Gunakan bila proyek/tim memilih pola **Cubit** (state sederhana/menengah) atau **Bloc** (alur berbasis *Event* eksplisit dengan *event transformer* seperti debounce/droppable):

```dart
// features/quiz/presentation/quiz_cubit.dart
import 'package:flutter_bloc/flutter_bloc.dart';
import '../domain/quiz_entities.dart';

sealed class QuizStatus {
  const QuizStatus();
}
final class QuizLoading extends QuizStatus { const QuizLoading(); }
final class QuizInProgress extends QuizStatus {
  const QuizInProgress(this.questions, this.selectedAnswers);
  final List<QuizQuestion> questions;
  final Map<String, String> selectedAnswers;
}
final class QuizError extends QuizStatus {
  const QuizError(this.message);
  final String message;
}

class QuizCubit extends Cubit<QuizStatus> {
  QuizCubit(this._repository) : super(const QuizLoading());
  final QuizRepository _repository;

  Future<void> load() async {
    emit(const QuizLoading());
    try {
      final questions = await _repository.fetchQuestions();
      emit(QuizInProgress(questions, const {}));
    } catch (_) {
      emit(const QuizError('Gagal memuat soal. Coba lagi.'));
    }
  }
}
```
- Uji Cubit/Bloc memakai `bloc_test` (`blocTest<QuizCubit, QuizStatus>(...)`).
- Gunakan Dart 3 `sealed class` untuk status agar `switch (state)` bersifat *exhaustive* (kompiler memperingatkan jika ada state yang belum ditangani di UI).

---

## 3. Standar `analysis_options.yaml` Ketat

Pasang aturan lint sejak hari pertama di root proyek:

```yaml
include: package:flutter_lints/flutter.yaml

analyzer:
  language:
    strict-casts: true
    strict-inference: true
    strict-raw-types: true
  errors:
    invalid_annotation_target: ignore

linter:
  rules:
    avoid_print: true
    prefer_const_constructors: true
    prefer_const_declarations: true
    prefer_final_locals: true
    require_trailing_commas: true
    unawaited_futures: true
    use_build_context_synchronously: true
    always_declare_return_types: true
```

---

## 4. Standar `.vscode/` (Kompatibel Open VSX & VS Code Marketplace)

Wajib dibuat saat inisialisasi proyek agar editor (`Code - OSS` / Open VSX maupun VS Code resmi) otomatis merekomendasikan ekstensi yang tepat dan menegakkan format proyek.

### A. `.vscode/extensions.json`
Gunakan **hanya** ID ekstensi yang tersedia di **Open VSX Registry** sekaligus **VS Code Marketplace**:

```json
{
  "recommendations": [
    "Dart-Code.dart-code",
    "Dart-Code.flutter",
    "robert-brunhage.flutter-riverpod-snippets",
    "usernamehw.errorlens",
    "redhat.vscode-yaml",
    "EditorConfig.EditorConfig"
  ]
}
```
*(Bila proyek memilih **BLoC/Cubit**, ganti `robert-brunhage.flutter-riverpod-snippets` dengan `"felixangelov.bloc"`.)*

### B. `.vscode/settings.json`
```json
{
  "[dart]": {
    "editor.defaultFormatter": "Dart-Code.dart-code",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll": "explicit",
      "source.organizeImports": "explicit"
    },
    "editor.rulers": [80]
  },
  "dart.previewFlutterUiGuides": true,
  "dart.previewFlutterUiGuidesCustomTracking": true,
  "dart.flutterHotReloadOnSave": "manual"
}
```

### C. `.vscode/launch.json`
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Flutter (Debug)",
      "request": "launch",
      "type": "dart",
      "program": "lib/main.dart"
    },
    {
      "name": "Flutter (Profile — Cek Performa)",
      "request": "launch",
      "type": "dart",
      "flutterMode": "profile",
      "program": "lib/main.dart"
    }
  ]
}
```
*(Tambahkan `"args": ["--dart-define-from-file=config/dev.json"]` ketika proyek sudah menggunakan multi-environment API.)*

---

## 5. Gate Verifikasi Per Fase (Flutter)

```bash
dart format --output=none --set-exit-if-changed .   # Format check
flutter analyze                                     # Static analysis (0 issues)
flutter test                                        # Unit + Widget tests
flutter build apk --debug                           # Verifikasi compile Android
```
