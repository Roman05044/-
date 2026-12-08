import fs from 'node:fs';
import process from 'node:process';

const inputPath = process.argv[2] ?? 'merged-results.json';
const outputPath = process.argv[3] ?? 'pr-comment.md';
const runUrl = process.env.RUN_URL ?? '';

function collectTestDetails(suites = [], parentTitles = []) {
  const failed = [];
  const flaky = [];

  for (const suite of suites) {
    const nextTitles = suite.title
      ? [...parentTitles, suite.title]
      : parentTitles;

    for (const spec of suite.specs ?? []) {
      const fullTitle = [...nextTitles, spec.title].join(' > ');
      for (const test of spec.tests ?? []) {
        if (test.status === 'unexpected') {
          failed.push(fullTitle);
        } else if (test.status === 'flaky') {
          flaky.push(fullTitle);
        }
      }
    }

    const nested = collectTestDetails(suite.suites ?? [], nextTitles);
    failed.push(...nested.failed);
    flaky.push(...nested.flaky);
  }

  return { failed, flaky };
}

function buildMarkdown() {
  const marker = '<!-- playwright-test-summary -->';

  if (!fs.existsSync(inputPath)) {
    const lines = [
      marker,
      '## Підсумок прогону Playwright',
      '',
      'Повний регресійний набір не запускався (помилка на етапі `quick` або `smoke`).',
    ];
    if (runUrl) {
      lines.push('', `[Відкрити запуск у GitHub Actions](${runUrl})`);
    }
    return lines.join('\n') + '\n';
  }

  const raw = fs.readFileSync(inputPath, 'utf8').replace(/^\uFEFF/, '');
  const report = JSON.parse(raw);
  const stats = report.stats ?? {};
  const passed = stats.expected ?? 0;
  const failed = stats.unexpected ?? 0;
  const flaky = stats.flaky ?? 0;
  const skipped = stats.skipped ?? 0;
  const total = passed + failed + flaky + skipped;
  const durationSec = ((stats.duration ?? 0) / 1000).toFixed(1);

  const statusText =
    failed > 0
      ? 'Виявлено падіння тестів'
      : flaky > 0
        ? 'Пройдено з нестабільними тестами'
        : 'Усі тести успішно пройдено';

  const { failed: failedList, flaky: flakyList } = collectTestDetails(
    report.suites,
  );

  const lines = [
    marker,
    `## Підсумок прогону Playwright: ${statusText}`,
    '',
    '| Метрика | Кількість |',
    '| --- | ---: |',
    `| Пройдено (passed) | **${passed}** |`,
    `| Упало (failed) | **${failed}** |`,
    `| Нестабільні (flaky) | **${flaky}** |`,
    `| Пропущено (skipped) | **${skipped}** |`,
    `| Усього (total) | **${total}** |`,
    `| Тривалість | **${durationSec} с** |`,
  ];

  if (failedList.length > 0) {
    lines.push('', '### Упалі тести');
    for (const title of failedList) {
      lines.push(`- \`${title}\``);
    }
  }

  if (flakyList.length > 0) {
    lines.push('', '### Нестабільні тести (flaky)');
    for (const title of flakyList) {
      lines.push(`- \`${title}\``);
    }
  }

  if (runUrl) {
    lines.push(
      '',
      `[Переглянути запуск та завантажити артефакт full-report](${runUrl})`,
    );
  }

  return lines.join('\n') + '\n';
}

const markdown = buildMarkdown();
fs.writeFileSync(outputPath, markdown, 'utf8');

if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown, 'utf8');
}
