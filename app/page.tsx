'use client';
import { useState, useEffect } from 'react';

/* ===================== SUPABASE ===================== */
const SUPABASE_URL = 'https://vpryenmfrovbadkwfmqm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_aLL11UGZnUnMCu0erl7PTQ_B64npXsp';

async function sbFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...((options.headers as Record<string, string>) ?? {}),
    },
  });
  if (!res.ok) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

async function getTasks() {
  return (await sbFetch('/tasks?order=id.asc')) ?? [];
}
async function insertTask(t: Omit<Task, 'id'>) {
  const res = await sbFetch('/tasks', {
    method: 'POST',
    body: JSON.stringify({
      name: t.name,
      start_date: t.start,
      end_date: t.end,
      cat: t.cat,
      status: t.status,
      memo: t.memo,
    }),
  });
  return res?.[0] ?? null;
}
async function updateTask(t: Task) {
  await sbFetch(`/tasks?id=eq.${t.id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      name: t.name,
      start_date: t.start,
      end_date: t.end,
      cat: t.cat,
      status: t.status,
      memo: t.memo,
    }),
  });
}

/* ===================== THEME ===================== */
const C = {
  bg0: '#0e0c16',
  bg1: '#131120',
  bg2: '#1a1630',
  bg3: '#221e38',
  border: '#2e2850',
  border2: '#3d3868',
  txt: '#e8e4ff',
  txt2: '#a09cc0',
  txt3: '#6b6890',
  accent: '#7c5cfc',
  accent2: '#c85cfc',
  accent3: '#fc5c8a',
  green: '#3dd68c',
  amber: '#fcb94d',
  blue: '#5caafc',
};

const CAT_COLOR: Record<string, string> = {
  制作: C.blue,
  事務: C.amber,
  SNS: C.accent3,
};
const CAT_BG: Record<string, string> = {
  制作: 'rgba(92,170,252,0.15)',
  事務: 'rgba(252,185,77,0.15)',
  SNS: 'rgba(252,92,138,0.15)',
};

/* ===================== DATA ===================== */
type Task = {
  id: number;
  name: string;
  start: string | null;
  end: string | null;
  cat: string;
  status: string;
  memo: string;
};

const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    name: '環境整備',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 2,
    name: 'テーマ設定',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 3,
    name: 'キャラクター設定',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 4,
    name: 'キャラクターラフ画成',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 5,
    name: 'キャラクターイラスト',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 6,
    name: 'シナリオ作成',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 7,
    name: 'アフレコ依頼',
    start: null,
    end: null,
    cat: '制作',
    status: '完了',
    memo: '',
  },
  {
    id: 8,
    name: 'アニメーション作成',
    start: '2026-04-22',
    end: '2026-04-29',
    cat: '制作',
    status: '未開始',
    memo: '',
  },
  {
    id: 9,
    name: 'SE・エフェクト作成',
    start: '2026-04-29',
    end: '2026-04-30',
    cat: '制作',
    status: '未開始',
    memo: '',
  },
  {
    id: 10,
    name: '15秒サンプル動画',
    start: '2026-04-26',
    end: '2026-04-28',
    cat: '制作',
    status: '未開始',
    memo: '',
  },
  {
    id: 11,
    name: 'パッケージデザイン',
    start: '2026-05-01',
    end: '2026-05-02',
    cat: '制作',
    status: '未開始',
    memo: '',
  },
  {
    id: 12,
    name: '特典おまけイラスト',
    start: '2026-05-03',
    end: '2026-05-04',
    cat: '制作',
    status: '未開始',
    memo: '',
  },
  {
    id: 13,
    name: '銀行口座開設',
    start: '2026-04-15',
    end: '2026-04-15',
    cat: '事務',
    status: '完了',
    memo: '',
  },
  {
    id: 14,
    name: 'プラットフォーム申請',
    start: '2026-04-20',
    end: '2026-04-23',
    cat: '事務',
    status: '完了',
    memo: '',
  },
  {
    id: 15,
    name: '作品価格決定',
    start: '2026-04-23',
    end: '2026-04-23',
    cat: '事務',
    status: '未開始',
    memo: '',
  },
  {
    id: 16,
    name: '審査用資料準備',
    start: '2026-05-01',
    end: '2026-05-05',
    cat: '事務',
    status: '未開始',
    memo: '',
  },
  {
    id: 17,
    name: '作品審査',
    start: '2026-05-05',
    end: '2026-05-06',
    cat: '事務',
    status: '未開始',
    memo: '',
  },
  {
    id: 18,
    name: '開業届準備・提出',
    start: '2026-04-16',
    end: '2026-04-25',
    cat: '事務',
    status: '未開始',
    memo: '',
  },
  {
    id: 19,
    name: '収益管理表制作',
    start: '2026-04-23',
    end: '2026-04-30',
    cat: '事務',
    status: '未開始',
    memo: '',
  },
  {
    id: 20,
    name: '予約投稿セット1',
    start: '2026-04-16',
    end: '2026-04-20',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 21,
    name: '予約投稿セット2',
    start: '2026-04-22',
    end: '2026-04-26',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 22,
    name: '予約投稿セット3',
    start: '2026-04-29',
    end: '2026-05-02',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 23,
    name: '登録促進ポスト',
    start: '2026-04-22',
    end: '2026-04-26',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 24,
    name: 'Xアカウントフォロー',
    start: '2026-04-26',
    end: '2026-05-10',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 25,
    name: 'ポスト環境整備',
    start: '2026-04-27',
    end: '2026-04-30',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 26,
    name: 'Xアカウント再作成',
    start: '2026-04-27',
    end: '2026-04-29',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 27,
    name: 'サンプル動画投稿',
    start: '2026-04-28',
    end: '2026-04-28',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
  {
    id: 28,
    name: '作品販売予告',
    start: '2026-04-29',
    end: '2026-04-30',
    cat: 'SNS',
    status: '未開始',
    memo: '',
  },
];

const PROMPT_CONTEXT = `【現在の状況（AI秘書より自動付加）】
・完了タスク: 7件 / 全28件（完了率25%）
・遅延中: アニメーション作成（30%、締切4/29）、作品価格決定（未着手、締切4/23）
・今週の空き: 月・火・水・木（1日6時間程度）
`;

/* ===================== HELPERS ===================== */
function daysInMonth(y: number, m: number) {
  return new Date(y, m, 0).getDate();
}
function toDate(s: string) {
  const [y, mo, d] = s.split('-').map(Number);
  return new Date(y, mo - 1, d);
}
function fmtDate(s: string | null) {
  if (!s) return '—';
  const d = toDate(s);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
function dbToTask(row: Record<string, unknown>): Task {
  return {
    id: row.id as number,
    name: row.name as string,
    start: (row.start_date as string | null) ?? null,
    end: (row.end_date as string | null) ?? null,
    cat: (row.cat as string) ?? '制作',
    status: (row.status as string) ?? '未開始',
    memo: (row.memo as string) ?? '',
  };
}

/* ===================== COMPONENTS ===================== */

function Modal({
  task,
  onClose,
  onSave,
}: {
  task: Partial<Task> | null;
  onClose: () => void;
  onSave: (t: Task) => void;
}) {
  const today = new Date().toISOString().split('T')[0];
  const [name, setName] = useState(task?.name ?? '');
  const [start, setStart] = useState(task?.start ?? today);
  const [end, setEnd] = useState(task?.end ?? today);
  const [cat, setCat] = useState(task?.cat ?? '制作');
  const [status, setStatus] = useState(task?.status ?? '未開始');
  const [memo, setMemo] = useState(task?.memo ?? '');
  if (!task) return null;

  const inp: React.CSSProperties = {
    width: '100%',
    padding: '8px 12px',
    background: C.bg2,
    border: `0.5px solid ${C.border2}`,
    borderRadius: 8,
    color: C.txt,
    fontSize: 12,
    fontFamily: 'inherit',
    outline: 'none',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: C.bg1,
          borderRadius: 16,
          padding: 24,
          width: 420,
          border: `1px solid ${C.border2}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 500,
            color: C.txt,
            marginBottom: 20,
          }}
        >
          {task.id ? 'タスクを編集' : '新しいタスクを追加'}
        </div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
            タスク名
          </div>
          <input
            style={inp}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例: キャラクターイラスト作成"
          />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
              開始日
            </div>
            <input
              type="date"
              style={inp}
              value={start ?? ''}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
              終了日
            </div>
            <input
              type="date"
              style={inp}
              value={end ?? ''}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
              カテゴリ
            </div>
            <select
              style={inp}
              value={cat}
              onChange={(e) => setCat(e.target.value)}
            >
              {['制作', '事務', 'SNS'].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
              ステータス
            </div>
            <select
              style={inp}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {['未開始', '進行中', '完了'].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
            メモ（任意）
          </div>
          <input
            style={inp}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="補足など"
          />
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button
            onClick={onClose}
            style={{
              padding: '7px 16px',
              borderRadius: 8,
              border: `0.5px solid ${C.border2}`,
              background: 'transparent',
              color: C.txt2,
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            キャンセル
          </button>
          <button
            onClick={() => {
              if (!name.trim()) return;
              onSave({
                id: task.id ?? 0,
                name,
                start: start || null,
                end: end || null,
                cat,
                status,
                memo,
              });
            }}
            style={{
              padding: '7px 16px',
              borderRadius: 8,
              border: 'none',
              background: `linear-gradient(135deg,${C.accent},${C.accent2})`,
              color: '#fff',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            保存する
          </button>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ tasks }: { tasks: Task[] }) {
  const done = tasks.filter((t) => t.status === '完了').length;
  const total = tasks.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const urgent = tasks.filter((t) => t.status !== '完了' && t.end).slice(0, 3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
          padding: '10px 14px',
          background: '#2a1220',
          border: `0.5px solid ${C.accent3}`,
          borderRadius: 10,
          fontSize: 13,
          color: '#fc9ab8',
        }}
      >
        <span style={{ fontSize: 18, color: C.accent3, flexShrink: 0 }}>⚠</span>
        <div>
          「アニメーション作成」の進捗が目標を下回っています（30% /
          目標60%）。集中ブロックの設定を推奨します。
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '14px 16px',
          background: C.bg2,
          border: `0.5px solid ${C.border2}`,
          borderRadius: 12,
        }}
      >
        <svg width={56} height={56} viewBox="0 0 56 56">
          <circle
            cx={28}
            cy={28}
            r={22}
            fill="none"
            stroke={C.border}
            strokeWidth={5}
          />
          <circle
            cx={28}
            cy={28}
            r={22}
            fill="none"
            stroke={C.accent2}
            strokeWidth={5}
            strokeDasharray={`${(2 * Math.PI * 22 * pct) / 100} ${
              2 * Math.PI * 22 * (1 - pct / 100)
            }`}
            strokeLinecap="round"
            transform="rotate(-90 28 28)"
          />
          <text
            x={28}
            y={33}
            textAnchor="middle"
            fontSize={13}
            fontWeight={500}
            fill={C.txt}
          >
            {pct}%
          </text>
        </svg>
        <div>
          <div style={{ fontSize: 11, color: C.txt3 }}>本日の進捗スコア</div>
          <div style={{ fontSize: 22, fontWeight: 500, color: C.txt }}>B+</div>
          <div style={{ fontSize: 11, color: C.accent }}>
            完了 {done}/{total}件
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 8,
        }}
      >
        {[
          { label: '全タスク', val: total, color: C.txt },
          { label: '完了', val: done, color: C.green },
          {
            label: '未開始',
            val: tasks.filter((t) => t.status === '未開始').length,
            color: C.txt3,
          },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              background: C.bg2,
              borderRadius: 10,
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 500, color: s.color }}>
              {s.val}
            </div>
            <div style={{ fontSize: 11, color: C.txt3, marginTop: 2 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
      <div>
        <div
          style={{
            fontSize: 11,
            color: C.txt3,
            letterSpacing: '0.07em',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          直近の締め切り
        </div>
        {urgent.map((t) => (
          <div
            key={t.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 10px',
              background: C.bg2,
              borderRadius: 10,
              border: `0.5px solid ${C.border2}`,
              marginBottom: 6,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: CAT_COLOR[t.cat],
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, fontSize: 13, color: C.txt }}>{t.name}</div>
            <div style={{ fontSize: 11, color: C.txt3 }}>{fmtDate(t.end)}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          background: `linear-gradient(135deg,${C.bg2},#2a1640)`,
          border: `0.5px solid ${C.accent}`,
          borderRadius: 14,
          padding: '12px 14px',
        }}
      >
        <div style={{ fontSize: 10, color: C.txt3, marginBottom: 4 }}>
          AI推奨 · 集中ブロック
        </div>
        <div style={{ fontSize: 14, fontWeight: 500, color: C.txt }}>
          14:00 — 16:00 執筆集中
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
          {['SNSブロック', '通知オフ', '120分'].map((p) => (
            <span
              key={p}
              style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 6,
                background: '#2e2058',
                color: C.accent2,
                border: `0.5px solid #5a3a90`,
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Timeline({
  tasks,
  onUpdate,
  onAdd,
}: {
  tasks: Task[];
  onUpdate: (t: Task) => void;
  onAdd: (t: Task) => void;
}) {
  const [filter, setFilter] = useState('all');
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(5);
  const [modal, setModal] = useState<Partial<Task> | null>(null);

  const filtered =
    filter === 'all' ? tasks : tasks.filter((t) => t.cat === filter);
  const days = daysInMonth(viewYear, viewMonth);
  const today = new Date();
  const isThisMonth =
    today.getFullYear() === viewYear && today.getMonth() + 1 === viewMonth;

  const shiftMonth = (d: number) => {
    let m = viewMonth + d,
      y = viewYear;
    if (m > 12) {
      m = 1;
      y++;
    }
    if (m < 1) {
      m = 12;
      y--;
    }
    setViewYear(y);
    setViewMonth(m);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {modal && (
        <Modal
          task={modal}
          onClose={() => setModal(null)}
          onSave={(t) => {
            if (t.id) onUpdate(t);
            else onAdd(t);
            setModal(null);
          }}
        />
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '10px 16px',
          borderBottom: `1px solid ${C.border}`,
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {['all', '制作', '事務', 'SNS'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '4px 12px',
                borderRadius: 20,
                fontSize: 11,
                cursor: 'pointer',
                border: `0.5px solid ${filter === f ? C.accent : C.border2}`,
                color: filter === f ? C.accent : C.txt2,
                background: filter === f ? '#1e1838' : 'transparent',
              }}
            >
              {f === 'all' ? 'すべて' : f}
            </button>
          ))}
        </div>
        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <button
            onClick={() => shiftMonth(-1)}
            style={{
              background: 'transparent',
              border: `0.5px solid ${C.border2}`,
              color: C.txt2,
              borderRadius: 6,
              padding: '3px 10px',
              cursor: 'pointer',
            }}
          >
            ‹
          </button>
          <span
            style={{
              fontSize: 13,
              color: C.txt,
              minWidth: 80,
              textAlign: 'center',
            }}
          >
            {viewYear}年{viewMonth}月
          </span>
          <button
            onClick={() => shiftMonth(1)}
            style={{
              background: 'transparent',
              border: `0.5px solid ${C.border2}`,
              color: C.txt2,
              borderRadius: 6,
              padding: '3px 10px',
              cursor: 'pointer',
            }}
          >
            ›
          </button>
        </div>
        <button
          onClick={() => setModal({})}
          style={{
            padding: '6px 14px',
            borderRadius: 8,
            fontSize: 12,
            background: `linear-gradient(135deg,${C.accent},${C.accent2})`,
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          ＋ 新規
        </button>
      </div>
      <div style={{ display: 'flex', overflowX: 'auto' }}>
        <div
          style={{
            width: 160,
            flexShrink: 0,
            borderRight: `1px solid ${C.border}`,
          }}
        >
          <div
            style={{
              height: 36,
              borderBottom: `1px solid ${C.border}`,
              padding: '0 12px',
              display: 'flex',
              alignItems: 'center',
              fontSize: 11,
              color: C.txt3,
            }}
          >
            タスク名
          </div>
          {filtered.map((t) => (
            <div
              key={t.id}
              onClick={() => setModal(t)}
              style={{
                height: 36,
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
                borderBottom: `0.5px solid ${C.border}`,
                gap: 6,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: CAT_COLOR[t.cat],
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  color: C.txt,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.name}
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, overflowX: 'auto' }}>
          <div
            style={{
              display: 'flex',
              height: 36,
              borderBottom: `1px solid ${C.border}`,
              background: C.bg1,
              position: 'sticky',
              top: 0,
            }}
          >
            {Array.from({ length: days }, (_, i) => {
              const d = i + 1,
                isToday = isThisMonth && d === today.getDate();
              return (
                <div
                  key={d}
                  style={{
                    flex: 1,
                    minWidth: 28,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    color: isToday ? C.accent : C.txt3,
                    borderRight: `0.5px solid ${C.border}`,
                    fontWeight: isToday ? 600 : 400,
                  }}
                >
                  {d}
                </div>
              );
            })}
          </div>
          {filtered.map((t) => {
            let barLeft = 0,
              barWidth = 0,
              visible = false;
            if (t.start && t.end) {
              const sd = toDate(t.start),
                ed = toDate(t.end);
              const sm = sd.getMonth() + 1,
                em = ed.getMonth() + 1;
              const sy = sd.getFullYear(),
                ey = ed.getFullYear();
              let s = 1,
                e = days;
              if (sy === viewYear && sm === viewMonth) {
                s = sd.getDate();
                visible = true;
              } else if (sy < viewYear || (sy === viewYear && sm < viewMonth)) {
                s = 1;
                visible = true;
              }
              if (ey === viewYear && em === viewMonth) {
                e = ed.getDate();
                visible = true;
              } else if (ey > viewYear || (ey === viewYear && em > viewMonth)) {
                e = days;
                visible = true;
              }
              if (sm === viewMonth && sy === viewYear) visible = true;
              if (em === viewMonth && ey === viewYear) visible = true;
              if (visible && s <= e) {
                barLeft = ((s - 1) / days) * 100;
                barWidth = ((e - s + 1) / days) * 100;
              } else visible = false;
            }
            return (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  height: 36,
                  borderBottom: `0.5px solid ${C.border}`,
                  position: 'relative',
                }}
              >
                {Array.from({ length: days }, (_, i) => {
                  const dow = new Date(viewYear, viewMonth - 1, i + 1).getDay();
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        minWidth: 28,
                        borderRight: `0.5px solid ${C.border}`,
                        background:
                          dow === 0 || dow === 6
                            ? 'rgba(255,255,255,0.015)'
                            : 'transparent',
                      }}
                    />
                  );
                })}
                {visible && (
                  <div
                    onClick={() => setModal(t)}
                    style={{
                      position: 'absolute',
                      top: 8,
                      height: 20,
                      left: `${barLeft}%`,
                      width: `calc(${barWidth}% - 2px)`,
                      background: CAT_BG[t.cat],
                      border: `0.5px solid ${CAT_COLOR[t.cat]}`,
                      borderRadius: 5,
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 6px',
                      fontSize: 10,
                      fontWeight: 500,
                      color: CAT_COLOR[t.cat],
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      opacity: t.status === '完了' ? 0.5 : 1,
                      zIndex: 1,
                    }}
                  >
                    {t.name}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PromptPage() {
  const [cat, setCat] = useState('plan');
  const [copied, setCopied] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>({
    p_tasks:
      'アニメーション作成（締切4/29）, SEエフェクト（締切4/30）, パッケージデザイン（締切5/2）',
    p_hours: '6時間',
    p_days: '月・火・水・木',
    p_note: '',
    r_done: '7',
    r_total: '28',
    r_good: 'キャラクター制作完了・銀行口座開設・プラットフォーム申請',
    r_bad: 'アニメーション作成が遅延、作品価格未決定',
    rc_tasks: 'アニメーション作成（締切4/29、現在30%）',
    rc_days: '3日',
    rc_hours: '5時間',
    cu_msg: '',
  });
  const set = (k: string, v: string) => setFields((p) => ({ ...p, [k]: v }));

  const prompts: Record<string, () => string> = {
    plan: () =>
      `あなたはクリエイターのAI秘書です。以下の情報をもとに今週の最適なスケジュールを時間割形式で立案してください。\n\n${PROMPT_CONTEXT}\n【タスク】\n${
        fields.p_tasks
      }\n\n【制約】\n・1日の作業時間: ${fields.p_hours}\n・作業可能日: ${
        fields.p_days
      }${
        fields.p_note ? '\n・補足: ' + fields.p_note : ''
      }\n\n曜日ごとに午前/午後で割り振り、各タスクの優先度もコメントしてください。`,
    review: () =>
      `あなたはクリエイターのAI秘書です。今週の進捗を診断してフィードバックをください。\n\n${PROMPT_CONTEXT}\n【今週の実績】\n完了: ${fields.r_done}件 / 全${fields.r_total}件\nできたこと: ${fields.r_good}\nできなかったこと: ${fields.r_bad}\n\n1. 進捗を100点満点で採点して理由を教えてください\n2. 来週への改善点を3つ挙げてください\n3. このペースで最終締切に間に合うか診断してください`,
    recover: () =>
      `あなたはクリエイターのAI秘書です。遅延タスクの挽回計画を立ててください。\n\n${PROMPT_CONTEXT}\n【遅延タスク】\n${fields.rc_tasks}\n\n【使える時間】\n残り: ${fields.rc_days} / 1日: ${fields.rc_hours}\n\n1. 遅延の深刻度（間に合う/ギリギリ/要交渉）を評価してください\n2. 日ごとの作業目標を設定してください\n3. 間に合わない場合の代替案も提案してください`,
    custom: () =>
      `あなたはクリエイターのAI秘書です。\n\n${PROMPT_CONTEXT}\n${fields.cu_msg}`,
  };

  const copy = () => {
    navigator.clipboard.writeText(prompts[cat]()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const inp: React.CSSProperties = {
    width: '100%',
    padding: '8px 12px',
    background: C.bg2,
    border: `0.5px solid ${C.border2}`,
    borderRadius: 8,
    color: C.txt,
    fontSize: 12,
    fontFamily: 'inherit',
    outline: 'none',
    resize: 'none' as const,
  };
  const categories = [
    { key: 'plan', label: 'スケジュール立案' },
    { key: 'review', label: '進捗レビュー' },
    { key: 'recover', label: '遅延回復計画' },
    { key: 'custom', label: 'カスタム入力' },
  ];

  return (
    <div style={{ display: 'flex', gap: 0, minHeight: 500 }}>
      <div
        style={{
          width: 180,
          borderRight: `1px solid ${C.border}`,
          padding: '12px 0',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: 10,
            color: C.txt3,
            padding: '0 16px 8px',
            letterSpacing: '0.07em',
          }}
        >
          相談カテゴリ
        </div>
        {categories.map((c) => (
          <div
            key={c.key}
            onClick={() => setCat(c.key)}
            style={{
              padding: '8px 16px',
              fontSize: 12,
              cursor: 'pointer',
              color: cat === c.key ? C.accent2 : C.txt2,
              background: cat === c.key ? C.bg2 : 'transparent',
              borderLeft: `2px solid ${
                cat === c.key ? C.accent2 : 'transparent'
              }`,
            }}
          >
            {c.label}
          </div>
        ))}
        <div
          style={{
            fontSize: 10,
            color: C.txt3,
            padding: '16px 16px 8px',
            letterSpacing: '0.07em',
          }}
        >
          リンク
        </div>
        <a
          href="https://claude.ai"
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'block',
            padding: '8px 16px',
            fontSize: 12,
            color: C.accent,
            textDecoration: 'none',
          }}
        >
          Claude.ai を開く ↗
        </a>
      </div>
      <div
        style={{
          flex: 1,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 16, fontWeight: 500, color: C.txt }}>
            {categories.find((c) => c.key === cat)?.label}
          </div>
          <div
            style={{
              marginLeft: 'auto',
              fontSize: 11,
              padding: '5px 12px',
              background: '#1e1838',
              border: `0.5px solid ${C.accent}`,
              borderRadius: 8,
              color: C.accent2,
            }}
          >
            コピーして Claude.ai に貼り付け
          </div>
        </div>
        {cat === 'plan' && (
          <>
            <div>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                現在のタスク（カンマ区切り）
              </div>
              <textarea
                style={inp}
                rows={2}
                value={fields.p_tasks}
                onChange={(e) => set('p_tasks', e.target.value)}
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  1日の作業時間
                </div>
                <input
                  style={inp}
                  value={fields.p_hours}
                  onChange={(e) => set('p_hours', e.target.value)}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  空き日
                </div>
                <input
                  style={inp}
                  value={fields.p_days}
                  onChange={(e) => set('p_days', e.target.value)}
                />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                制約・補足
              </div>
              <input
                style={inp}
                value={fields.p_note}
                onChange={(e) => set('p_note', e.target.value)}
                placeholder="例: 水曜午後は撮影で使えない"
              />
            </div>
          </>
        )}
        {cat === 'review' && (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  完了件数
                </div>
                <input
                  style={inp}
                  value={fields.r_done}
                  onChange={(e) => set('r_done', e.target.value)}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  全件数
                </div>
                <input
                  style={inp}
                  value={fields.r_total}
                  onChange={(e) => set('r_total', e.target.value)}
                />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                今週できたこと
              </div>
              <textarea
                style={inp}
                rows={2}
                value={fields.r_good}
                onChange={(e) => set('r_good', e.target.value)}
              />
            </div>
            <div>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                できなかったこと
              </div>
              <textarea
                style={inp}
                rows={2}
                value={fields.r_bad}
                onChange={(e) => set('r_bad', e.target.value)}
              />
            </div>
          </>
        )}
        {cat === 'recover' && (
          <>
            <div>
              <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                遅延タスクと締め切り
              </div>
              <textarea
                style={inp}
                rows={2}
                value={fields.rc_tasks}
                onChange={(e) => set('rc_tasks', e.target.value)}
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  残り日数
                </div>
                <input
                  style={inp}
                  value={fields.rc_days}
                  onChange={(e) => set('rc_days', e.target.value)}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
                  1日の作業時間
                </div>
                <input
                  style={inp}
                  value={fields.rc_hours}
                  onChange={(e) => set('rc_hours', e.target.value)}
                />
              </div>
            </div>
          </>
        )}
        {cat === 'custom' && (
          <div>
            <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
              聞きたいこと・依頼内容
            </div>
            <textarea
              style={inp}
              rows={5}
              value={fields.cu_msg}
              onChange={(e) => set('cu_msg', e.target.value)}
              placeholder="例: 今のタスク状況をもとに来週の月〜金のスケジュールを作ってください"
            />
          </div>
        )}
        <div>
          <div style={{ fontSize: 11, color: C.txt3, marginBottom: 6 }}>
            生成されるプロンプト
          </div>
          <div
            style={{
              background: C.bg0,
              border: `0.5px solid ${C.border}`,
              borderRadius: 8,
              padding: 12,
              fontSize: 11,
              color: C.txt2,
              lineHeight: 1.8,
              whiteSpace: 'pre-wrap',
              fontFamily: 'monospace',
              maxHeight: 200,
              overflowY: 'auto',
            }}
          >
            {prompts[cat]()}
          </div>
        </div>
        <button
          onClick={copy}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 18px',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            background: copied
              ? 'linear-gradient(135deg,#1a4d35,#1a5040)'
              : `linear-gradient(135deg,${C.accent},${C.accent2})`,
            color: copied ? C.green : '#fff',
            border: 'none',
            cursor: 'pointer',
            alignSelf: 'flex-start',
          }}
        >
          {copied ? '✓ コピーしました！' : 'プロンプトをコピー'}
        </button>
      </div>
    </div>
  );
}

/* ===================== MAIN APP ===================== */
export default function App() {
  const [page, setPage] = useState<'dashboard' | 'timeline' | 'prompt'>(
    'dashboard'
  );
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    getTasks().then((rows) => {
      if (rows && rows.length > 0) {
        setTasks(rows.map(dbToTask));
        setSynced(true);
      } else {
        // DBが空ならINITIAL_TASKSを挿入
        Promise.all(INITIAL_TASKS.map((t) => insertTask(t))).then((results) => {
          const inserted = results
            .filter(Boolean)
            .map((r) => dbToTask(r as Record<string, unknown>));
          setTasks(inserted.length > 0 ? inserted : INITIAL_TASKS);
          setSynced(inserted.length > 0);
        });
      }
      setLoading(false);
    });
  }, []);

  const handleUpdate = async (t: Task) => {
    setTasks((prev) => prev.map((x) => (x.id === t.id ? t : x)));
    await updateTask(t);
  };

  const handleAdd = async (t: Task) => {
    const res = await insertTask(t);
    if (res) setTasks((prev) => [...prev, dbToTask(res)]);
    else setTasks((prev) => [...prev, { ...t, id: Date.now() }]);
  };

  const done = tasks.filter((t) => t.status === '完了').length;
  const total = tasks.length;

  const navItems = [
    { key: 'dashboard' as const, label: 'ダッシュボード', icon: '⊞' },
    { key: 'timeline' as const, label: 'タイムライン', icon: '▤' },
    { key: 'prompt' as const, label: 'AIに相談', icon: '✦' },
  ];

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: C.bg0,
        color: C.txt,
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
          background: C.bg1,
          borderBottom: `1px solid ${C.border}`,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: `linear-gradient(135deg,${C.accent},${C.accent2})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 15,
              color: '#fff',
            }}
          >
            ✦
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>AI秘書</div>
            <div style={{ fontSize: 10, color: C.txt3 }}>
              {loading
                ? '読込中...'
                : synced
                ? '☁ Supabase同期済み'
                : 'ローカルモード'}
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 2,
            background: C.bg2,
            borderRadius: 8,
            padding: 3,
          }}
        >
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => setPage(n.key)}
              style={{
                padding: '5px 14px',
                borderRadius: 6,
                fontSize: 12,
                background: page === n.key ? C.bg3 : 'transparent',
                color: page === n.key ? C.txt : C.txt2,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {n.icon} {n.label}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: C.txt3 }}>
          完了率{' '}
          <span style={{ color: C.accent2, fontWeight: 500 }}>
            {total > 0 ? Math.round((done / total) * 100) : 0}%
          </span>
        </div>
      </div>
      <div
        style={{
          height: 2,
          background: `linear-gradient(90deg,${C.accent},${C.accent2},${C.accent3})`,
        }}
      />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '20px 16px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: C.txt3 }}>
            読み込み中...
          </div>
        ) : (
          <>
            {page === 'dashboard' && <Dashboard tasks={tasks} />}
            {page === 'timeline' && (
              <div
                style={{
                  background: C.bg1,
                  border: `0.5px solid ${C.border2}`,
                  borderRadius: 14,
                  overflow: 'hidden',
                }}
              >
                <Timeline
                  tasks={tasks}
                  onUpdate={handleUpdate}
                  onAdd={handleAdd}
                />
              </div>
            )}
            {page === 'prompt' && (
              <div
                style={{
                  background: C.bg1,
                  border: `0.5px solid ${C.border2}`,
                  borderRadius: 14,
                  overflow: 'hidden',
                }}
              >
                <PromptPage />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
