import { formatThaiShortDate } from '@/lib/format';
import type { HealthSummary, LifeLogItem } from '@/types/flower';

export interface NormalizedHealthSummary {
  readinessScore: number | null;
  readinessLabel: string;
  anomalyLevel: 'OK' | 'WATCH' | 'ALERT';
  avgSleepHours: number | null;
  sleepDebt7d: number | null;
  avgHrvMs: number | null;
  avgRestingHrBpm: number | null;
  avgBodyBattery: number | null;
  avgStress: number | null;
  hrvDeltaPct: number | null;
  rhrDeltaBpm: number | null;
  calendarContext: string;
}

export interface LatestHealthMetrics {
  latestDate: string;
  sleepHours: number | null;
  sleepScore: number | null;
  deepMin: number | null;
  remMin: number | null;
  sleepDate: string;
  hrvMs: number | null;
  hrvStatus: string;
  hrvDate: string;
  restingHr: number | null;
  bodyBattery: number | null;
  bbLowest: number | null;
  stressAvg: number | null;
  steps: number | null;
  stepsDate: string;
  intensityMin: number | null;
  exercise: string;
}

export interface DoctorDailyBrief {
  score: number | null;
  colorScore: number | null;
  statusLabel: string;
  tone: 'excellent' | 'good' | 'moderate' | 'tired' | 'alert' | 'waiting';
  headline: string;
  advice: string;
  gentleActions: string[];
}

function toValidNum(val: unknown, allowZero = false): number | null {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  if (!Number.isFinite(n)) return null;
  if (!allowZero && n <= 0) return null;
  return n;
}

function findLatestWithField(
  logs: LifeLogItem[],
  field: keyof LifeLogItem,
  allowZero = false
): { value: number | null; row: LifeLogItem | null } {
  for (let i = logs.length - 1; i >= 0; i--) {
    const row = logs[i];
    const v = toValidNum(row?.[field], allowZero);
    if (v !== null) return { value: v, row };
  }
  return { value: null, row: null };
}

export function normalizeHealthSummary(
  hs: HealthSummary | null | undefined,
  logs: LifeLogItem[] = []
): NormalizedHealthSummary {
  const rd = hs?.readiness;
  const rawScore =
    toValidNum(rd?.score, true) ??
    toValidNum(hs?.readiness_score, true);
  const readinessScore =
    rawScore !== null ? Math.max(0, Math.min(100, Math.round(rawScore))) : null;

  const rawAnomaly = String(hs?.anomalyLevel || hs?.anomaly_level || 'OK')
    .trim()
    .toUpperCase();
  const anomalyLevel: 'OK' | 'WATCH' | 'ALERT' =
    rawAnomaly === 'ALERT' ? 'ALERT' : rawAnomaly === 'WATCH' ? 'WATCH' : 'OK';

  // Fallback 7-day average sleep from valid lifeLogs if backend value missing
  let avgSleepHours = toValidNum(hs?.avgSleepHours) ?? toValidNum(hs?.avg_sleep_7d);
  if (avgSleepHours === null && logs.length > 0) {
    const validSleeps = logs
      .slice(-7)
      .map((l) => toValidNum(l.sleep_hours))
      .filter((v): v is number => v !== null);
    if (validSleeps.length > 0) {
      avgSleepHours =
        Math.round((validSleeps.reduce((a, b) => a + b, 0) / validSleeps.length) * 10) / 10;
    }
  }

  return {
    readinessScore,
    readinessLabel: String(rd?.label || hs?.readiness_label || 'สมดุล'),
    anomalyLevel,
    avgSleepHours,
    sleepDebt7d: toValidNum(hs?.sleepDebt7d, true) ?? toValidNum(hs?.sleep_debt_hours, true),
    avgHrvMs: toValidNum(hs?.avgHrvMs) ?? toValidNum(hs?.avg_hrv_28d),
    avgRestingHrBpm: toValidNum(hs?.avgRestingHrBpm) ?? toValidNum(hs?.avg_rhr_28d),
    avgBodyBattery: toValidNum(hs?.avgBodyBattery),
    avgStress: toValidNum(hs?.avgStress),
    hrvDeltaPct: toValidNum(hs?.deltas?.hrvPct, true),
    rhrDeltaBpm: toValidNum(hs?.deltas?.rhrBpm, true),
    calendarContext: String(hs?.calendarContext || ''),
  };
}

export function resolveLatestHealthMetrics(
  logs: LifeLogItem[] = [],
  hs?: HealthSummary | null
): LatestHealthMetrics {
  const latest = logs[logs.length - 1];
  const latestDate = latest?.date || '';

  const sleepHit = findLatestWithField(logs, 'sleep_hours', false);
  const sleepScoreHit = findLatestWithField(logs, 'sleep_score', false);
  const deepHit = findLatestWithField(logs, 'deep_min', true);
  const remHit = findLatestWithField(logs, 'rem_min', true);
  const hrvHit = findLatestWithField(logs, 'hrv_ms', false);
  const rhrHit = findLatestWithField(logs, 'resting_hr', false);
  const bbHit = findLatestWithField(logs, 'body_battery', false);
  const bbLowHit = findLatestWithField(logs, 'bb_lowest', true);
  const stressHit = findLatestWithField(logs, 'stress_avg', false);
  const stepsPositiveHit = findLatestWithField(logs, 'steps', false);
  const intensityHit = findLatestWithField(logs, 'intensity_min', false);

  let hrvStatus = '';
  for (let i = logs.length - 1; i >= 0; i--) {
    const s = String(logs[i]?.hrv_status || '').trim();
    if (s) {
      hrvStatus = s;
      break;
    }
  }

  let exercise = '';
  for (let i = logs.length - 1; i >= 0; i--) {
    const ex = String(logs[i]?.exercise || '').trim();
    if (ex) {
      exercise = ex;
      break;
    }
  }

  const latestStepsRaw = toValidNum(latest?.steps, true);
  const useLatestSteps = latestStepsRaw !== null && latestStepsRaw > 0;

  return {
    latestDate,
    sleepHours: sleepHit.value ?? toValidNum(hs?.avgSleepHours),
    sleepScore: sleepScoreHit.value,
    deepMin: deepHit.value,
    remMin: remHit.value,
    sleepDate: sleepHit.row?.date || latestDate,
    hrvMs: hrvHit.value ?? toValidNum(hs?.avgHrvMs),
    hrvStatus,
    hrvDate: hrvHit.row?.date || latestDate,
    restingHr: rhrHit.value ?? toValidNum(hs?.avgRestingHrBpm),
    bodyBattery: bbHit.value ?? toValidNum(hs?.avgBodyBattery),
    bbLowest: bbLowHit.value,
    stressAvg: stressHit.value ?? toValidNum(hs?.avgStress),
    steps: useLatestSteps ? latestStepsRaw : stepsPositiveHit.value ?? latestStepsRaw,
    stepsDate: useLatestSteps ? latestDate : stepsPositiveHit.row?.date || latestDate,
    intensityMin: intensityHit.value ?? toValidNum(latest?.intensity_min, true),
    exercise,
  };
}

export function buildDoctorDailyBrief(
  hs: HealthSummary | null | undefined,
  logs: LifeLogItem[] = []
): DoctorDailyBrief {
  const norm = normalizeHealthSummary(hs, logs);
  const metrics = resolveLatestHealthMetrics(logs, hs);

  // If backend didn't send readiness score, softly estimate from Body Battery + Sleep
  let rawScore = norm.readinessScore;
  if (rawScore === null) {
    if (metrics.bodyBattery !== null || metrics.sleepHours !== null) {
      const bbPart = metrics.bodyBattery !== null ? metrics.bodyBattery : 70;
      const sleepPart =
        metrics.sleepHours !== null ? Math.min(100, Math.round((metrics.sleepHours / 7.5) * 100)) : 70;
      rawScore = Math.max(0, Math.min(100, Math.round(bbPart * 0.55 + sleepPart * 0.45)));
    }
  }

  if (rawScore === null) {
    return {
      score: null,
      colorScore: null,
      statusLabel: 'รอตรวจเช็ก',
      tone: 'waiting',
      headline: 'สวัสดีครับ หมอยังรอข้อมูลจากนาฬิกาของวันนี้อยู่นะครับ',
      advice:
        'ถ้านาฬิกาซิงก์ข้อมูลการพักผ่อนเข้ามาเรียบร้อยแล้ว เดี๋ยวหมอจะช่วยดูภาพรวมอาการและแนะนำจังหวะการใช้แรงสำหรับวันนี้ให้ทันทีเลยครับ',
      gentleActions: [
        'ดื่มน้ำเปล่าสักแก้วหลังตื่นนอนช่วยให้ร่างกายสดชื่นขึ้นครับ',
        'รอซิงก์ Garmin รอบถัดไปหรือกดรีเฟรชด้านบนเพื่ออัปเดตล่าสุด',
      ],
    };
  }

  const isAlert = norm.anomalyLevel === 'ALERT';
  const isWatch = norm.anomalyLevel === 'WATCH';
  const sleepHrs = metrics.sleepHours;
  const stressAvg = metrics.stressAvg;
  const sleepDebt = norm.sleepDebt7d ?? 0;
  const hrvDrop = norm.hrvDeltaPct !== null ? norm.hrvDeltaPct <= -10 : false;
  const rhrHigh = norm.rhrDeltaBpm !== null ? norm.rhrDeltaBpm >= 4 : false;
  const hasShiftDuty = /(เวร|ยาม|ดึก|shift)/i.test(norm.calendarContext);
  const hasSportToday = /(กอล์ฟ|บอล|วิ่ง|ออกกำลัง|ยิม|ว่าย|แบด)/i.test(norm.calendarContext);

  const effectiveScore = isAlert ? Math.min(rawScore, 24) : rawScore;
  let statusLabel = '';
  let tone: DoctorDailyBrief['tone'] = 'good';
  let headline = '';
  let advice = '';
  const gentleActions: string[] = [];

  if (isAlert || effectiveScore < 25) {
    statusLabel = 'ควรพักฟื้น';
    tone = 'alert';
    headline = 'วันนี้ร่างกายส่งสัญญาณว่าอ่อนล้ามาก หรืออาจกำลังจะไม่สบายนะครับ';
    advice =
      'ดูจากภาพรวมแล้วร่างกายกำลังซ่อมแซมตัวเองหนักกว่าปกติ หมอแนะนำให้ชะลอทุกอย่างลงก่อน งดออกกำลังกายหนักและงานหักโหม ดื่มน้ำอุ่นพักผ่อนให้เต็มที่ และลองสังเกตตัวเองว่ามีอาการเพลียหรือเจ็บคอไหมนะครับ';
    gentleActions.push('งดออกกำลังกายหนักวันนี้ เน้นพักผ่อนและยืดเหยียดเบาๆ พอครับ');
    gentleActions.push('ดื่มน้ำอุ่นให้บ่อยขึ้น และพยายามเข้านอนให้เร็วกว่าปกติคืนนี้');
  } else if (effectiveScore < 45) {
    statusLabel = 'ล้าสะสม';
    tone = 'tired';
    headline = 'วันนี้ร่างกายดูเหนื่อยล้าสะสมพอสมควร ควรค่อยๆ ไปไม่ต้องฝืนนะครับ';
    const reason =
      (sleepHrs !== null && sleepHrs < 6) || sleepDebt >= 5
        ? 'ช่วงนี้ดูเหมือนพักผ่อนยังไม่ค่อยพอ ร่างกายเลยยังเติมแรงกลับมาได้ไม่เต็มที่ครับ'
        : stressAvg !== null && stressAvg >= 40
          ? 'เมื่อวานร่างกายน่าจะเจอกับความเครียดหรือใช้พลังไปค่อนข้างเยอะ เลยยังฟื้นตัวไม่สนิทครับ'
          : 'จังหวะการฟื้นตัวของร่างกายวันนี้ตกลงกว่าวันปกติของคุณพอสมควรเลยครับ';
    advice = `${reason} วันนี้จัดการเฉพาะงานที่จำเป็นก่อน หาจังหวะพักสายตาระหว่างวัน และคืนนี้ลองปิดจอเร็วขึ้นอีกหน่อยเพื่อให้ร่างกายได้ชาร์จแบตคืนนะครับ`;
    gentleActions.push('เปลี่ยนจากการออกกำลังหนักเป็นเดินเบาๆ หรือพักร่างกายเต็มวันจะดีกว่าครับ');
    gentleActions.push('หลีกเลี่ยงคาเฟอีนช่วงบ่ายเพื่อให้คืนนี้หลับได้ลึกขึ้น');
  } else if (effectiveScore < 65) {
    statusLabel = 'พอใช้ · ประคองแรง';
    tone = 'moderate';
    headline = 'ร่างกายทำงานได้ตามปกติครับ แต่มีอาการล้าซ่อนอยู่เล็กน้อย';
    const reason =
      (sleepHrs !== null && sleepHrs < 6.3) || sleepDebt >= 4
        ? 'ช่วงที่ผ่านมาพักผ่อนน้อยไปนิด ทำให้แรงสำรองวันนี้ยังไม่เต็มร้อยครับ'
        : stressAvg !== null && stressAvg >= 36
          ? 'ดูเหมือนเมื่อวานจะใช้พลังงานหรือมีความเครียดค่อนข้างมาก ร่างกายเลยขอเวลาฟื้นตัวเพิ่มอีกนิดครับ'
          : isWatch || hrvDrop || rhrHigh
            ? 'ระบบฟื้นตัวของร่างกายวันนี้ยังไม่นิ่งเท่าวันปกติของคุณครับ'
            : 'ระดับพลังงานวันนี้ถือว่าอยู่กลางๆ พอไปได้เรื่อยๆ ครับ';
    advice = `${reason} วันนี้ลุยงานตามแผนได้สบาย แต่อย่าเพิ่งหักโหมเกินไป หาเวลาพักสั้นๆ ระหว่างวัน และคืนนี้ลองเข้านอนเร็วขึ้นสักครึ่งชั่วโมง พรุ่งนี้จะตื่นมาสดชื่นขึ้นเยอะเลยครับ`;
    gentleActions.push('ออกกำลังกายระดับเบาถึงปานกลางได้ แต่อย่าเพิ่งเร่งหนักจนหมดแรงครับ');
    gentleActions.push('จิบน้ำระหว่างวันและลุกยืดเส้นทุก 1–2 ชั่วโมงช่วยลดความล้าได้ดีมากครับ');
  } else if (effectiveScore < 80) {
    statusLabel = 'เกณฑ์ดี';
    tone = 'good';
    headline = 'ภาพรวมสุขภาพวันนี้แข็งแรงดี พร้อมลุยงานและกิจกรรมได้สบายเลยครับ';
    if (sleepDebt >= 3) {
      advice =
        'แม้จะยังมีความล้าค้างจากวันก่อนๆ อยู่นิดหน่อย แต่ร่างกายรับมือได้ดีมากครับ วันนี้ทำงานสำคัญและออกกำลังกายตามปกติได้เลย แค่ดูแลเรื่องดื่มน้ำและไม่นอนดึกคืนนี้ก็เยี่ยมแล้วครับ';
    } else if (stressAvg !== null && stressAvg >= 35) {
      advice =
        'ร่างกายพักผ่อนมาดีพอสมควรเลยครับ เหลือแค่หาจังหวะผ่อนคลายความตึงเครียดระหว่างวันเพิ่มอีกนิด วันนี้ทำกิจกรรมและออกกำลังกายได้ตามแผนสบายๆ ครับ';
    } else {
      advice =
        'การพักผ่อนและสมดุลของร่างกายอยู่ในเกณฑ์ดีมาก ไม่มีสัญญาณน่ากังวลเลยครับ วันนี้เหมาะทั้งการทำงานที่ต้องใช้สมาธิและการออกกำลังกายตามแผนเลยครับ';
    }
    gentleActions.push('จัดงานสำคัญในช่วงที่สมาธิดีที่สุดของวันได้เลยครับ');
    gentleActions.push('ออกกำลังกายตามแผนได้ปกติ อย่าลืมวอร์มอัปและดื่มน้ำให้เพียงพอนะครับ');
  } else {
    statusLabel = 'ฟิตเต็มที่';
    tone = 'excellent';
    headline = 'วันนี้ร่างกายฟื้นตัวดีเยี่ยม สดชื่นและพร้อมลุยเต็มที่เลยครับ!';
    advice =
      'เมื่อคืนพักผ่อนได้เต็มอิ่มมาก ระบบร่างกายสมดุลดีไม่มีสัญญาณอ่อนล้าเลยครับ วันนี้เป็นวันที่เหมาะสุดๆ สำหรับงานสำคัญที่ต้องใช้พลังสมองสูง หรือจะจัดเต็มออกกำลังกายตามเป้าหมายก็ได้เต็มที่เลยครับ';
    gentleActions.push('เหมาะมากสำหรับการลุยงานยากหรือออกกำลังกายแบบเต็มประสิทธิภาพครับ');
    gentleActions.push('รักษาวินัยเวลาเข้านอนแบบนี้ต่อไป ร่างกายจะฟิตต่อเนื่องเลยครับ');
  }

  if (hasShiftDuty && effectiveScore >= 25) {
    gentleActions.push('ช่วงนี้มีคิวเข้าเวร อย่าลืมหาจังหวะงีบสั้นๆ หรือพักฟื้นชดเชยด้วยนะครับ');
  } else if (hasSportToday && effectiveScore >= 45) {
    gentleActions.push('วันนี้มีคิวออกกำลังกาย อย่าลืมเติมน้ำและเกลือแร่ให้พอทั้งก่อนและหลังเล่นนะครับ');
  }

  return {
    score: rawScore,
    colorScore: effectiveScore,
    statusLabel,
    tone,
    headline,
    advice,
    gentleActions,
  };
}

export function formatMetricDateHint(metricDate: string, latestDate: string): string {
  if (!metricDate || metricDate === latestDate) return '';
  return ` · ล่าสุด ${formatThaiShortDate(metricDate)}`;
}
