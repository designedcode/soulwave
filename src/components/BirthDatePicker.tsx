"use client";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: currentYear - 1907 }, (_, i) => currentYear - i);
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

interface BirthDatePickerProps {
  month: number;
  day: number;
  year: number;
  onMonthChange: (m: number) => void;
  onDayChange: (d: number) => void;
  onYearChange: (y: number) => void;
  label?: string;
}

export function BirthDatePicker({
  month, day, year,
  onMonthChange, onDayChange, onYearChange,
  label = "Date of birth",
}: BirthDatePickerProps) {
  const selectClass = "input-brand w-full px-3 py-3 text-sm";

  return (
    <div>
      {label && <label className="mb-2 block text-sm font-medium text-mauve">{label}</label>}
      <div className="grid grid-cols-3 gap-3">
        <select value={month} onChange={(e) => onMonthChange(parseInt(e.target.value))} className={selectClass}>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        <select value={day} onChange={(e) => onDayChange(parseInt(e.target.value))} className={selectClass}>
          {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={year} onChange={(e) => onYearChange(parseInt(e.target.value))} className={selectClass}>
          {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
    </div>
  );
}
