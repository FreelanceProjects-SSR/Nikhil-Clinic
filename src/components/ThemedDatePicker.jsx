import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const formatDate = (date) =>
  `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

const isSameDay = (first, second) =>
  first &&
  second &&
  first.getFullYear() === second.getFullYear() &&
  first.getMonth() === second.getMonth() &&
  first.getDate() === second.getDate();

export default function ThemedDatePicker({ name }) {
  const today = useMemo(() => new Date(), []);
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState("down");
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const wrapperRef = useRef(null);
  const popupRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const frame = window.requestAnimationFrame(() => {
      const popupRect = popupRef.current?.getBoundingClientRect();
      if (!popupRect) return;

      const topSafeArea = 116;
      const bottomSafeArea = 24;

      if (popupRect.top < topSafeArea) {
        window.scrollBy({
          top: popupRect.top - topSafeArea,
          behavior: "smooth"
        });
      } else if (popupRect.bottom > window.innerHeight - bottomSafeArea) {
        window.scrollBy({
          top: popupRect.bottom - window.innerHeight + bottomSafeArea,
          behavior: "smooth"
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open, direction]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
    const startDate = new Date(firstDay);
    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + index);
      return day;
    });
  }, [viewDate]);

  const moveMonth = (offset) => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  };

  const toggleCalendar = () => {
    if (!open && wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      const popupHeight = 370;
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;

      setDirection(spaceAbove >= popupHeight && spaceAbove > spaceBelow ? "up" : "down");
    }

    setOpen((current) => !current);
  };

  const selectDate = (date) => {
    setSelectedDate(date);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input type="hidden" name={name} value={selectedDate ? formatDate(selectedDate) : ""} />
      <button
        type="button"
        onClick={toggleCalendar}
        className={`flex w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3 text-left font-semibold outline-none ring-dental-honey transition ${
          open ? "border-dental-gold ring-2" : "border-dental-honey/30 hover:border-dental-gold"
        }`}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className={selectedDate ? "text-dental-ink" : "text-stone-400"}>
          {selectedDate ? formatDate(selectedDate) : "dd-mm-yyyy"}
        </span>
        <CalendarDays className="h-5 w-5 shrink-0 text-dental-ink" />
      </button>

      {open && (
        <div
          ref={popupRef}
          className={`absolute left-0 z-40 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-dental-honey/30 bg-dental-pearl p-4 shadow-glow ${
            direction === "up" ? "bottom-[calc(100%+0.45rem)]" : "top-[calc(100%+0.45rem)]"
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => moveMonth(-1)}
              className="grid h-9 w-9 place-items-center rounded-full text-dental-ink transition hover:bg-dental-gold hover:text-white"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <p className="font-black text-dental-ink">
              {monthNames[viewDate.getMonth()]}, {viewDate.getFullYear()}
            </p>
            <button
              type="button"
              onClick={() => moveMonth(1)}
              className="grid h-9 w-9 place-items-center rounded-full text-dental-ink transition hover:bg-dental-gold hover:text-white"
              aria-label="Next month"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {weekDays.map((day) => (
              <span key={day} className="py-1 text-xs font-black text-dental-gold">
                {day}
              </span>
            ))}
            {calendarDays.map((date) => {
              const inCurrentMonth = date.getMonth() === viewDate.getMonth();
              const selected = isSameDay(date, selectedDate);
              const currentDay = isSameDay(date, today);

              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => selectDate(date)}
                  className={`grid h-9 place-items-center rounded-xl text-sm font-bold transition ${
                    selected
                      ? "bg-dental-gold text-white shadow-soft"
                      : currentDay
                        ? "border border-dental-gold text-dental-gold hover:bg-dental-gold hover:text-white"
                        : inCurrentMonth
                          ? "text-dental-ink hover:bg-dental-gold hover:text-white"
                          : "text-stone-400 hover:bg-dental-honey hover:text-white"
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-dental-honey/20 pt-3">
            <button
              type="button"
              onClick={() => setSelectedDate(null)}
              className="rounded-full px-3 py-1.5 text-xs font-black text-dental-gold transition hover:bg-dental-cream"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => selectDate(today)}
              className="rounded-full bg-dental-gold px-3 py-1.5 text-xs font-black text-white transition hover:bg-dental-ink"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
