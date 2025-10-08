import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar, Clock, Plus } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const appointments = [
  { id: 1, date: "2025-10-08", time: "08:00", patient: "Aiden Lee", provider: "Dr. Carter", type: "Physical" },
  { id: 2, date: "2025-10-08", time: "09:30", patient: "Maya Singh", provider: "Dr. Liu", type: "Follow-up" },
  { id: 3, date: "2025-10-09", time: "10:00", patient: "Luis Garcia", provider: "Dr. Patel", type: "Consultation" },
  { id: 4, date: "2025-10-10", time: "11:00", patient: "Emma Wilson", provider: "Dr. Carter", type: "Lab Review" },
  { id: 5, date: "2025-10-12", time: "14:00", patient: "James Brown", provider: "Dr. Ross", type: "Check-up" },
  { id: 6, date: "2025-10-15", time: "09:00", patient: "Sophia Davis", provider: "Dr. Liu", type: "New Patient" },
];

export const AppointmentCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 8)); // October 8, 2025
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2025, 9, 8));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const isToday = (day: number) => {
    const today = new Date(2025, 9, 8); // Current date
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
  };

  const hasAppointments = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.some(apt => apt.date === dateStr);
  };

  const getAppointmentsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.filter(apt => apt.date === dateStr);
  };

  const selectedDateAppointments = selectedDate 
    ? getAppointmentsForDate(selectedDate.getDate())
    : [];

  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="aspect-square" />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(
      <motion.button
        key={day}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSelectedDate(new Date(year, month, day))}
        className={`aspect-square p-2 rounded-lg text-sm font-medium transition-colors relative
          ${isSelected(day) ? 'bg-gradient-to-br from-primary-600 to-accent-600 text-custom-blue shadow-lg' : ''}
          ${isToday(day) && !isSelected(day) ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 ring-2 ring-primary-500' : ''}
          ${!isSelected(day) && !isToday(day) ? 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-900 dark:text-gray-100' : ''}
        `}
      >
        {day}
        {hasAppointments(day) && (
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5">
            {getAppointmentsForDate(day).slice(0, 3).map((_, i) => (
              <div key={i} className={`h-1 w-1 rounded-full ${isSelected(day) ? 'bg-custom-blue' : 'bg-primary-500'}`} />
            ))}
          </div>
        )}
      </motion.button>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Calendar */}
      <div className="lg:col-span-2">
        <Card>
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-custom-blue">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={previousMonth} className="p-2">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="ghost" onClick={nextMonth} className="p-2">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Day Names */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {dayNames.map(day => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full bg-primary-500"></div>
              <span className="text-gray-600 dark:text-gray-400">Has Appointments</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full ring-2 ring-primary-500"></div>
              <span className="text-gray-600 dark:text-gray-400">Today</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Appointments for Selected Date */}
      <div>
        <Card title={selectedDate ? `Appointments - ${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}` : "Select a Date"}>
          {selectedDate && selectedDateAppointments.length > 0 ? (
            <div className="space-y-3">
              {selectedDateAppointments.map((apt) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-primary-500" />
                    <span className="font-semibold text-gray-900 dark:text-custom-blue">{apt.time}</span>
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300 mb-1">{apt.patient}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{apt.provider}</div>
                  <Badge variant="default" className="mt-2">{apt.type}</Badge>
                </motion.div>
              ))}
            </div>
          ) : selectedDate ? (
            <div className="text-center py-8">
              <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">No appointments scheduled</p>
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 dark:text-gray-400">Click a date to view appointments</p>
            </div>
          )}
        </Card>

        <div className="mt-4">
          <Button variant="primary" className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            New Appointment
          </Button>
        </div>
      </div>
    </div>
  );
};

